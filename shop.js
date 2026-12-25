const productsData = [
    {
        id: 1,
        name: "Pulse Ultra Smartwatch",
        category: "Watches",
        price: 199,
        rating: 4.9,
        reviews: "1.4k",
        isNew: true,
        image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 2,
        name: "Pulse Active Band",
        category: "Watches",
        price: 149,
        rating: 4.7,
        reviews: "980",
        isNew: false,
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 3,
        name: "Pulse Sport Edition",
        category: "Watches",
        price: 129,
        rating: 4.6,
        reviews: "640",
        isNew: false,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 4,
        name: "Aura Minimal Watch",
        category: "Watches",
        price: 119,
        rating: 4.5,
        reviews: "420",
        isNew: true,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 5,
        name: "Pulse Rugged",
        category: "Watches",
        price: 169,
        rating: 4.8,
        reviews: "760",
        isNew: false,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 6,
        name: "Studio Pro Headphones",
        category: "Audio",
        price: 89,
        rating: 4.7,
        reviews: "1.1k",
        isNew: false,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 7,
        name: "Buds Air Pro",
        category: "Audio",
        price: 129,
        rating: 4.8,
        reviews: "2.0k",
        isNew: true,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 8,
        name: "Boom Portable Speaker",
        category: "Audio",
        price: 79,
        rating: 4.7,
        reviews: "1.5k",
        isNew: false,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 9,
        name: "Pixel Pro Smartphone",
        category: "Phones",
        price: 699,
        rating: 4.9,
        reviews: "890",
        isNew: true,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 10,
        name: "Veloce 5G Edge",
        category: "Phones",
        price: 599,
        rating: 4.6,
        reviews: "510",
        isNew: false,
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 11,
        name: "Lumix Mirrorless Cam",
        category: "Cameras",
        price: 849,
        rating: 4.8,
        reviews: "340",
        isNew: true,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 12,
        name: "Action Shot 4K",
        category: "Cameras",
        price: 349,
        rating: 4.7,
        reviews: "470",
        isNew: false,
        image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 13,
        name: "MagCharge Slim Dock",
        category: "Accessories",
        price: 59,
        rating: 4.6,
        reviews: "620",
        isNew: false,
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=90"
    },
    {
        id: 14,
        name: "USB-C Hub Pro",
        category: "Accessories",
        price: 69,
        rating: 4.8,
        reviews: "530",
        isNew: false,
        image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?auto=format&fit=crop&w=800&q=90"
    }
];

let selectedCategory = "All";
let maxPrice = 900;
let searchQuery = "";
let sortBy = "featured";
let cartCount = 0;

const productsGrid = document.getElementById("productsGrid");
const showingText = document.getElementById("showingText");
const categoryButtons = document.querySelectorAll(".category-btn");
const priceRange = document.getElementById("priceRange");
const maxPriceValue = document.getElementById("maxPriceValue");
const productSearch = document.getElementById("productSearch");
const navSearchInput = document.getElementById("navSearchInput");
const sortSelect = document.getElementById("sortSelect");
const cartCountEl = document.getElementById("cartCount");

function updateCategoryCounts() {
    document.querySelectorAll(".cat-count-badge").forEach((badge) => {
        const cat = badge.getAttribute("data-count");
        if (cat === "All") {
            badge.textContent = productsData.length;
        } else {
            badge.textContent = productsData.filter((p) => p.category === cat).length;
        }
    });
}

function getFilteredProducts() {
    let filtered = productsData.filter((item) => {
        const matchCat = selectedCategory === "All" || item.category === selectedCategory;
        const matchPrice = item.price <= maxPrice;
        const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase().trim());
        return matchCat && matchPrice && matchSearch;
    });

    if (sortBy === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
}

function renderProducts() {
    const list = getFilteredProducts();
    showingText.textContent = `Showing ${list.length} products`;

    if (list.length === 0) {
        productsGrid.innerHTML = `<div class="empty-state">No products match your current filter.</div>`;
        return;
    }

    productsGrid.innerHTML = list
        .map(
            (product) => `
            <article class="product-card">
                <div class="product-img-box">
                    ${product.isNew ? `<span class="badge badge-new">New</span>` : ""}
                    <span class="badge badge-cat">${product.category}</span>
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-meta">
                        <span class="product-rating">★ ${product.rating} <small>(${product.reviews} reviews)</small></span>
                        <span class="product-price">$${product.price}</span>
                    </div>
                </div>
                <div class="product-actions">
                    <button type="button" class="btn btn-white add-cart-btn" data-name="${product.name}">Add to Cart</button>
                    <button type="button" class="btn btn-black view-btn" data-name="${product.name}" data-price="${product.price}">View</button>
                </div>
            </article>
        `
        )
        .join("");

    document.querySelectorAll(".add-cart-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            cartCount += 1;
            cartCountEl.textContent = cartCount;
            alert(`تمت إضافة "${btn.getAttribute("data-name")}" إلى السلة.`);
        });
    });

    document.querySelectorAll(".view-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            alert(`${btn.getAttribute("data-name")} — السعر: $${btn.getAttribute("data-price")}`);
        });
    });
}

categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        selectedCategory = btn.getAttribute("data-category");
        renderProducts();
    });
});

priceRange.addEventListener("input", () => {
    maxPrice = Number(priceRange.value);
    maxPriceValue.textContent = `$${maxPrice}`;
    renderProducts();
});

productSearch.addEventListener("input", () => {
    searchQuery = productSearch.value;
    navSearchInput.value = searchQuery;
    renderProducts();
});

navSearchInput.addEventListener("input", () => {
    searchQuery = navSearchInput.value;
    productSearch.value = searchQuery;
    renderProducts();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    renderProducts();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
searchBtn.addEventListener("click", () => {
    searchBox.classList.toggle("active");
    if (searchBox.classList.contains("active")) {
        navSearchInput.focus();
    }
});

const params = new URLSearchParams(window.location.search);
const initialCat = params.get("cat");
if (initialCat) {
    const targetBtn = Array.from(categoryButtons).find(
        (b) => b.getAttribute("data-category").toLowerCase() === initialCat.toLowerCase()
    );
    if (targetBtn) {
        selectedCategory = targetBtn.getAttribute("data-category");
    }
}

updateCategoryCounts();
renderProducts();