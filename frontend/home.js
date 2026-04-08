document.addEventListener('DOMContentLoaded', () => {
    // Fetch and Render Home Page Gallery
    async function fetchHomeGallery() {
        try {
            const response = await fetch(`${API_URL}/products?featured=true`);
            const products = await response.json();
            
            const gallery = document.getElementById('products-gallery');
            if (gallery) {
                gallery.innerHTML = products.map(product => `
                    <a href="product-detail.html?id=${product._id}" class="gallery-item">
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
            }
        } catch (err) {
            console.error('Error fetching home gallery:', err);
        }
    }

    fetchHomeGallery();
});
