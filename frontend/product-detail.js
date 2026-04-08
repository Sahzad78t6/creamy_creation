document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    if (!productId) {
        window.location.href = 'gallery.html';
        return;
    }

    let basePrice = 0;
    let selectedMultiplier = 1;

    // UI Elements
    const detailName = document.getElementById('detailName');
    const detailImage = document.getElementById('detailImage');
    const detailCategory = document.getElementById('detailCategory');
    const detailRating = document.getElementById('detailRating');
    const detailReviews = document.getElementById('detailReviews');
    const detailPrice = document.getElementById('detailPrice');
    const detailDescription = document.getElementById('detailDescription');
    const detailIngredients = document.getElementById('detailIngredients');
    const weightBtns = document.querySelectorAll('.weight-btn');
    const buyNowBtn = document.getElementById('buyNow');

    // Fetch Product Details
    async function loadProductDetails() {
        try {
            const response = await fetch(`${API_URL}/products/${productId}`);
            const product = await response.json();
            
            if (!product) throw new Error('Product not found');

            // Update UI
            detailName.textContent = product.name;
            detailImage.src = product.image;
            detailCategory.textContent = product.category;
            detailRating.textContent = product.rating;
            detailReviews.textContent = product.reviewsCount;
            detailDescription.textContent = product.detailedDescription || product.description;
            detailIngredients.textContent = product.ingredients ? product.ingredients.join(', ') : 'Not specified';
            
            basePrice = product.price;
            updatePrice();
        } catch (err) {
            console.error('Error loading product details:', err);
            alert('Failed to load product. Returning to gallery.');
            window.location.href = 'gallery.html';
        }
    }

    // Price Update Logic
    function updatePrice() {
        const finalPrice = Math.round(basePrice * selectedMultiplier);
        detailPrice.textContent = `₹${finalPrice}`;
    }

    // Weight Selection
    weightBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            weightBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedMultiplier = parseFloat(btn.dataset.multiplier);
            updatePrice();
        });
    });

    // Inquire via WhatsApp Logic
    buyNowBtn.addEventListener('click', () => {
        const weightText = document.querySelector('.weight-btn.active').textContent;
        const isEggless = document.getElementById('eggless').checked ? 'Eggless' : 'Normal';
        const isSugarFree = document.getElementById('sugarfree').checked ? 'Sugar-Free' : 'Regular Sugar';
        const message = document.getElementById('cakeMessage').value;
        
        const text = `Hello Creamy Creation! I'd like to inquire about:
*Product:* ${detailName.textContent}
*Weight:* ${weightText}
*Type:* ${isEggless}, ${isSugarFree}
*Personalized Message:* ${message || 'None'}
*Price:* ${detailPrice.textContent}`;

        const whatsappUrl = `https://wa.me/911234567890?text=${encodeURIComponent(text)}`;
        window.open(whatsappUrl, '_blank');
    });

    loadProductDetails();
});
