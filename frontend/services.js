document.addEventListener('DOMContentLoaded', () => {
    // Fetch and Render Professional Services
    async function fetchServices() {
        try {
            const response = await fetch(`${API_URL}/services`);
            const services = await response.json();
            
            const servicesGrid = document.getElementById('services-grid');
            if (servicesGrid) {
                servicesGrid.innerHTML = services.map(service => `
                    <div class="card animation-fade-in">
                        <div style="position: relative; overflow: hidden; border-radius: 20px; margin-bottom: 2rem;">
                            <img src="${service.image}" alt="${service.name}" style="width: 100%; height: 250px; object-fit: cover; transition: transform 0.5s ease;">
                            ${service.isPopular ? '<span class="badge" style="position: absolute; top: 1rem; right: 1rem; background: var(--primary); color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600;">POPULAR</span>' : ''}
                        </div>
                        <h3>${service.name}</h3>
                        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">${service.description}</p>
                        
                        <ul style="text-align: left; margin-bottom: 2rem; padding-left: 1rem;">
                            ${service.features.map(f => `<li style="margin-bottom: 0.5rem; color: #777;"><i class="fas fa-check" style="color: var(--primary); margin-right: 0.5rem; font-size: 0.9rem;"></i> ${f}</li>`).join('')}
                        </ul>
                        
                        <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #eee; padding-top: 1.5rem;">
                            <span style="font-weight: 700; color: var(--primary); font-size: 1.2rem;">From ₹${service.basePrice}</span>
                            <a href="contact.html" class="btn btn-primary" style="padding: 0.6rem 1.2rem; font-size: 0.9rem;">Book Now</a>
                        </div>
                    </div>
                `).join('');
            }
        } catch (err) {
            console.error('Error fetching services:', err);
            const grid = document.getElementById('services-grid');
            if(grid) grid.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">Failed to load services. Please try again later.</p>';
        }
    }

    fetchServices();
});
