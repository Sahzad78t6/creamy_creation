document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    
    // Sticky Header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('section, .card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // Injected visibility CSS
    const style = document.createElement('style');
    style.innerHTML = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // API Base URL
    const API_URL = 'https://creamy-creation.onrender.com/api';

    // Fetch and Render Products
    async function fetchProducts() {
        try {
            const response = await fetch(`${API_URL}/products`);
            const products = await response.json();
            
            const gallery = document.getElementById('products-gallery');
            if (gallery) {
                gallery.innerHTML = products.map(product => `
                    <div class="gallery-item">
                        <img src="${product.image}" alt="${product.name}">
                        <div class="gallery-overlay">
                            <h3>${product.name}</h3>
                            <p>${product.description}</p>
                        </div>
                    </div>
                `).join('');
            }

            const servicesGrid = document.getElementById('services-grid');
            if (servicesGrid) {
                servicesGrid.innerHTML = products.map(product => `
                    <div class="card">
                        <img src="${product.image}" alt="${product.name}" style="border-radius: 15px; margin-bottom: 1.5rem;">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <a href="contact.html" class="btn btn-outline" style="margin-top: 1rem;">Order Now</a>
                    </div>
                `).join('');
            }
        } catch (err) {
            console.error('Error fetching products:', err);
        }
    }

    fetchProducts();

    // Contact Form Submission
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                message: document.getElementById('message').value
            };

            try {
                const response = await fetch(`${API_URL}/contact`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    alert('Thank you for your message! We will get back to you shortly.');
                    orderForm.reset();
                } else {
                    alert('Something went wrong. Please try again.');
                }
            } catch (err) {
                console.error('Error submitting form:', err);
                alert('Connection error. Please check if the backend is running.');
            }
        });
    }
});
