const products = [
    // 🔌 Electronics
    {
        id: 1,
        name: "Smartphone",
        price: 15000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    },
    {
        id: 2,
        name: "Laptop",
        price: 45000,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1999,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1580894908361-967195033215"
    },

    // 👕 Fashion
    {
        id: 4,
        name: "T-Shirt",
        price: 999,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
        id: 5,
        name: "Jeans",
        price: 1999,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    },

    // 👟 Shoes
    {
        id: 6,
        name: "Running Shoes",
        price: 2499,
        category: "shoes",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        id: 7,
        name: "Sneakers",
        price: 2999,
        category: "shoes",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
    },

    // 🛒 Groceries
    {
        id: 8,
        name: "Rice 5kg",
        price: 450,
        category: "groceries",
        image: "https://images.unsplash.com/photo-1586201375761-83865001e31c"
    },
    {
        id: 9,
        name: "Milk 1L",
        price: 60,
        category: "groceries",
        image: "https://images.unsplash.com/photo-1580910051074-3eb694886505"
    },

    // 🏠 Home
    {
        id: 10,
        name: "Chair",
        price: 2500,
        category: "home",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
    },
    {
        id: 11,
        name: "Wall Clock",
        price: 800,
        category: "home",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
    },

    // ⌚ Watches
    {
        id: 12,
        name: "Luxury Watch",
        price: 5999,
        category: "watches",
        image: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d"
    },

    // 💄 Beauty
    {
        id: 13,
        name: "Perfume",
        price: 1499,
        category: "beauty",
        image: "https://images.unsplash.com/photo-1615634262417-6a0f3d6c27c5"
    },

    // 🏀 Sports
    {
        id: 14,
        name: "Football",
        price: 799,
        category: "sports",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b"
    },

    // 📚 Books
    {
        id: 15,
        name: "Programming Book",
        price: 999,
        category: "books",
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(items) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    items.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="price">₹${product.price}</div>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

function filterProducts(category) {
    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.getElementById("cartCount").innerText = cart.length;
}

displayProducts(products);
updateCartCount();
