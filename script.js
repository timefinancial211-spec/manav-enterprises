
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Men's T-Shirt",
        price: 499,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 4,
        name: "Sports Shoes",
        price: 1499,
        category: "sports",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 5,
        name: "Smartphone",
        price: 12999,
        category: "mobile",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"
    },
    {
        id: 6,
        name: "Coffee Mug",
        price: 299,
        category: "home",
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400"
    },
    {
        id: 7,
        name: "Fresh Fruits",
        price: 199,
        category: "grocery",
        image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400"
    },
    {
        id: 8,
        name: "Beauty Products",
        price: 799,
        category: "beauty",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400"
    }
];

const savedProducts = JSON.parse(
    localStorage.getItem("manavProducts") || "[]"
);

products.push(...savedProducts);

let cart = [];
let selectedCategory = "all";

const productList = document.getElementById("product-list");
const search = document.getElementById("search");
const cartButton = document.getElementById("cart");

function displayProducts(items) {
    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" 
                     alt="${product.name}" loading="lazy">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price.toLocaleString("en-IN")}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
<button class="buy-now" onclick="buyNow(${product.id})">
    Buy Now
</button>

            </div>
        `;
    });
}

function filterProducts() {
    const value = search.value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(value);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

search.addEventListener("input", filterProducts);

document.querySelectorAll(".categories button")
    .forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category;

            document.querySelectorAll(".categories button")
                .forEach(btn => btn.classList.remove("active"));

            button.classList.add("active");

            filterProducts();
        });
    });


cart = JSON.parse(localStorage.getItem("manavCart") || "[]");

const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price}</p>

                    <button onclick="changeQuantity(${item.id}, -1)">
                        −
                    </button>

                    ${item.quantity}

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                    <button onclick="removeItem(${item.id})">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cartTotal.textContent = total.toLocaleString("en-IN");
    cartButton.textContent = `🛒 Cart (${count})`;

    localStorage.setItem("manavCart", JSON.stringify(cart));
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

cartButton.addEventListener("click", () => {
    cartPanel.classList.add("open");
});

document.getElementById("close-cart")
    .addEventListener("click", () => {
        cartPanel.classList.remove("open");
    });

document.getElementById("checkout")
    .addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {        
cartPanel.classList.remove("open");
document.getElementById("checkout-panel").classList.add("open");

        }
    });

document.querySelector('[data-category="all"]')
    .classList.add("active");

displayProducts(products);
updateCart();


function buyNow(id) {
    addToCart(id);
    cartPanel.classList.add("open");
}

const checkoutPanel = document.getElementById("checkout-panel");
const checkoutForm = document.getElementById("checkout-form");

document.getElementById("close-checkout")
    .addEventListener("click", () => {
        checkoutPanel.classList.remove("open");
        cartPanel.classList.add("open");
    });

checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo order successful! Thank you for shopping with Manav Enterprises.");

    cart = [];
    updateCart();

    checkoutForm.reset();
    checkoutPanel.classList.remove("open");
});

const authPanel = document.getElementById("auth-panel");
const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authName = document.getElementById("auth-name");
const authSubmit = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");
const toggleAuth = document.getElementById("toggle-auth");
const loginBtn = document.getElementById("login-btn");

let isSignup = false;
let isLoggedIn = false;

loginBtn.addEventListener("click", () => {
    if (isLoggedIn) {
        if (confirm("Do you want to logout?")) {
            isLoggedIn = false;
            loginBtn.textContent = "👤 Login";
        }
    } else {
        authPanel.classList.add("open");
    }
});

document.getElementById("close-auth")
    .addEventListener("click", () => {
        authPanel.classList.remove("open");
        authForm.reset();
    });

toggleAuth.addEventListener("click", () => {
    isSignup = !isSignup;

    authTitle.textContent = isSignup ? "Create Account" : "Login";

    authName.hidden = !isSignup;
    authName.required = isSignup;

    authSubmit.textContent = isSignup ? "Sign Up" : "Login";

    authMessage.textContent = isSignup
        ? "Already have an account?"
        : "Don't have an account?";

    toggleAuth.textContent = isSignup
        ? "Login"
        : "Create Account";
});

authForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (isSignup) {
        alert("Demo signup successful!");
    } else {
        alert("Demo login successful!");
    }

    isLoggedIn = true;
    loginBtn.textContent = "👤 Logout";

    authForm.reset();
    authPanel.classList.remove("open");
});
