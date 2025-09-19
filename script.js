document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const menuIcon = document.getElementById('menu-icon');
    const mainNav = document.querySelector('.main-nav');
    menuIcon.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // Fade-in on Scroll Animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100); // Stagger the animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));


    // --- STRIPE PAYMENT INTEGRATION ---
    // This is a placeholder for your Stripe logic.
    // To make this work, you will need a backend server (like Node.js).

    // 1. Get your Stripe publishable key and initialize Stripe.js
    // const stripe = Stripe('YOUR_STRIPE_PUBLISHABLE_KEY');

    const buyButtons = document.querySelectorAll('.btn-buy');

    buyButtons.forEach(button => {
        button.addEventListener('click', async (event) => {
            const productId = event.target.dataset.productId;
            console.log(`Purchase initiated for product: ${productId}`);

            // 2. Prevent the default action
            event.preventDefault();

            // 3. Show a loading state on the button
            button.textContent = 'Processing...';
            button.disabled = true;
            
            // --- BACKEND LOGIC REQUIRED FROM HERE ---
            // 4. Create a Checkout Session on your server
            // Your frontend will send a request to your backend.
            /*
            try {
                const response = await fetch('/create-checkout-session', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ productId: productId }),
                });

                const session = await response.json();

                // 5. Redirect to Stripe Checkout page
                const result = await stripe.redirectToCheckout({
                    sessionId: session.id,
                });

                if (result.error) {
                    // If `redirectToCheckout` fails, display the error to your customer.
                    alert(result.error.message);
                }
            } catch (error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            } finally {
                 // 6. Restore button state if there was an error
                 button.textContent = 'Buy Now';
                 button.disabled = false;
            }
            */
           
           // ** FOR DEMO PURPOSES **
           // This alert simulates the process. Replace with real Stripe logic.
           setTimeout(() => {
                alert(`This is where you would redirect to Stripe for product ID: ${productId}.\nYou need a backend to handle this securely.`);
                button.textContent = 'Buy Now';
                button.disabled = false;
           }, 1000);

        });
    });
});
