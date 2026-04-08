document.addEventListener('DOMContentLoaded', () => {
    const reviewsList = document.getElementById('reviewsList');
    const reviewForm = document.getElementById('reviewForm');
    const productSelect = document.getElementById('reviewProduct');

    async function loadInitialData() {
        try {
            // Load products for the select dropdown
            const prodRes = await fetch(`${API_URL}/products`);
            const products = await prodRes.json();
            
            products.forEach(p => {
                const opt = document.createElement('option');
                opt.value = p._id;
                opt.textContent = p.name;
                productSelect.appendChild(opt);
            });

            // Load some generic reviews (since we don't have a global reviews endpoint yet, we'll fetch for featured products)
            // For a startup level project, we'd normally have a /api/reviews/latest endpoint.
            // Let's just fetch reviews for the first product for now.
            if (products.length > 0) {
                const revRes = await fetch(`${API_URL}/reviews/${products[0]._id}`);
                const reviews = await revRes.json();
                renderReviews(reviews);
            }
        } catch (err) {
            console.error('Error loading reviews data:', err);
        }
    }

    function renderReviews(reviews) {
        // Clear except the first hardcoded one
        const hardcoded = reviewsList.querySelector('.review-card:first-child');
        reviewsList.innerHTML = '';
        if (hardcoded) reviewsList.appendChild(hardcoded);

        reviews.forEach(rev => {
            const div = document.createElement('div');
            div.className = 'review-card animation-fade-in';
            div.innerHTML = `
                <div class="stars">${'<i class="fas fa-star"></i>'.repeat(rev.rating)}</div>
                <h4>${rev.customerName}</h4>
                <p>"${rev.comment}"</p>
                <span class="date">${new Date(rev.createdAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
            `;
            reviewsList.appendChild(div);
        });
    }

    reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            customerName: document.getElementById('reviewName').value,
            productId: productSelect.value,
            rating: parseInt(document.getElementById('reviewRating').value),
            comment: document.getElementById('reviewComment').value
        };

        try {
            const response = await fetch(`${API_URL}/reviews`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert('Thank you for your feedback! It means a lot to us.');
                reviewForm.reset();
                // Reload reviews for this product
                const revRes = await fetch(`${API_URL}/reviews/${formData.productId}`);
                const reviews = await revRes.json();
                renderReviews(reviews);
            } else {
                alert('Error submitting review. Please try again.');
            }
        } catch (err) {
            console.error('Submission error:', err);
            alert('Connection failed. Is the server running?');
        }
    });

    loadInitialData();
});
