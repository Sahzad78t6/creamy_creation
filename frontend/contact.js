document.addEventListener('DOMContentLoaded', () => {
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
