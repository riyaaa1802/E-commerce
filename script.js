
const products = [
    {
        id: 1,
        name: "Elegant Pink Dress",
        price: 1499,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500"
    },
    {
        id: 2,
        name: "Classic Handbag",
        price: 1999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    },
    {
        id: 3,
        name: "Stylish Sneakers",
        price: 2499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Luxury Watch",
        price: 2999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Fashion Sunglasses",
        price: 899,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 6,
        name: "Beautiful Heels",
        price: 1799,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500"
    },
    {
        id: 7,
        name: "Women's Perfume",
        price: 1299,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
    },
    {
        id: 8,
        name: "Casual Outfit",
        price: 2199,
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
    }
];

let cart = [];

// DISPLAY PRODUCTS
function displayProducts(items) {
    const productList = document.getElementById("productList");

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.innerHTML = items.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <div class="rating">★★★★★</div>
                <h3>${product.name}</h3>
                <div class="price">₹${product.price}</div>
                <button onclick="addToCart(${product.id})">
                    Add to Cart +
                </button>
            </div>
        </div>
    `).join("");
}

// ADD TO CART
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// UPDATE CART
function updateCart() {
    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = cart.map(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            return `
                <div class="cart-item">
                    <span>${item.name} × ${item.quantity}</span>
                    <span>₹${item.price * item.quantity}</span>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            `;
        }).join("");
    }

    document.getElementById("cartCount").innerText = count;
    document.getElementById("total").innerText = total;
}

// REMOVE PRODUCT
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// OPEN/CLOSE CART
function toggleCart() {
    document.getElementById("cartSection").classList.toggle("show");
}

// CHECKOUT
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with Blush Boutique!");

    cart = [];
    updateCart();
}

// SEARCH PRODUCTS
document.getElementById("search").addEventListener("input", function() {
    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});

// LOAD PRODUCTS
displayProducts(products);
updateCart();
