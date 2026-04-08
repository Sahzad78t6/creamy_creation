document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('fullGallery');
    const filterContainer = document.getElementById('categoryFilters');
    const searchInput = document.getElementById('productSearch');
    
    let allProducts = [];
    let activeCategory = 'All';

    // Fetch and Display Categories
    async function loadCategories() {
        try {
            const response = await fetch(`${API_URL}/categories`);
            const categories = await response.json();
            
            categories.forEach(cat => {
                const btn = document.createElement('button');
                btn.className = 'filter-btn';
                btn.dataset.category = cat.name;
                btn.textContent = cat.name;
                btn.onclick = () => filterByCategory(cat.name);
                filterContainer.appendChild(btn);
            });
        } catch (err) {
            console.error('Error loading categories:', err);
        }
    }

    // Fetch and Display Products
    async function loadProducts() {
        try {
            const response = await fetch(`${API_URL}/products`);
            allProducts = await response.json();
            renderGallery(allProducts);
        } catch (err) {
            console.error('Error loading products:', err);
        }
    }

    // Render Gallery Items
    function renderGallery(products) {
        galleryGrid.innerHTML = products.map(product => `
            <a href="product-detail.html?id=${product._id}" class="gallery-item" data-category="${product.category}">
                <img src="${product.image}" alt="${product.name}">
                <div class="gallery-overlay">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div style="margin-top: 1rem; color: #fff;">
                        <span>₹${product.price}</span>
                        <span style="float: right;"><i class="fas fa-star" style="color: #FFD700;"></i> ${product.rating}</span>
                    </div>
                </div>
            </a>
        `).join('');

        // Re-initialize animations for new items
        document.querySelectorAll('.gallery-item').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }

    // Filter by Category
    function filterByCategory(category) {
        activeCategory = category;
        
        // Update UI
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) btn.classList.add('active');
        });

        const filtered = category === 'All' 
            ? allProducts 
            : allProducts.filter(p => p.category === category);
        
        renderGallery(filtered);
    }

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        const filtered = allProducts.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchTerm);
            const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
            return matchesSearch && matchesCategory;
        });

        renderGallery(filtered);
    });

    loadCategories();
    loadProducts();
});
