const products = [
    { id: 1, name: "Strawberry Chiffon", price: 185000, category: "Cakes", image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400" },
    { id: 2, name: "Chocolate Ganache", price: 210000, category: "Cakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
    { id: 3, name: "Almond Croissant", price: 35000, category: "Pastry", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400" },
    { id: 4, name: "Garlic Cheese Bread", price: 18000, category: "Bread", image: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=400" },
    { id: 5, name: "Japanese Cheesecake", price: 120000, category: "Cakes", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400" },
    { id: 6, name: "Butter Croissant", price: 22000, category: "Pastry", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400" }
];

let cartCount = 0;

function renderProducts(filter = "all") {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = "";

    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

    filtered.forEach(p => {
        const priceStr = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(p.price);
        grid.innerHTML += `
            <div class="cat-item">
                <img src="${p.image}" alt="${p.name}">
                <small style="color:#d63384; font-weight:bold">${p.category}</small>
                <h3 style="margin:5px 0">${p.name}</h3>
                <p style="font-weight:bold; color:#666">${priceStr}</p>
                <button class="btn-shop" onclick="addToCart('${p.name}')">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(name) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert(`${name} ditambahkan ke keranjang!`);
}

// Event Listeners
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.dataset.category);
    });
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.style.padding = window.scrollY > 50 ? "10px 5%" : "15px 5%";
});

document.addEventListener('DOMContentLoaded', () => renderProducts());