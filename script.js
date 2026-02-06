document.addEventListener('DOMContentLoaded', () => {

    // --- Billing Toggle Logic ---
    const billingSwitch = document.getElementById('billing-switch');
    const monthlyPrices = document.querySelectorAll('.price-monthly');
    const yearlyPrices = document.querySelectorAll('.price-yearly');
    let isYearlyBilling = false;

    if (billingSwitch) {
        billingSwitch.addEventListener('change', function () {
            isYearlyBilling = this.checked;

            if (isYearlyBilling) {
                // Show Yearly Prices
                monthlyPrices.forEach(el => el.classList.remove('show'));
                yearlyPrices.forEach(el => el.classList.add('show'));
            } else {
                // Show Monthly Prices
                yearlyPrices.forEach(el => el.classList.remove('show'));
                monthlyPrices.forEach(el => el.classList.add('show'));
            }
        });
    }

    // --- FAQ Accordion Logic ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                }
            });

            // Toggle current item
            item.classList.toggle('active');

            const answer = item.querySelector('.faq-answer');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // --- Checkout Modal Logic ---
    const modalOverlay = document.getElementById('checkout-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const subscribeBtns = document.querySelectorAll('.pricing-card .btn');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');

    // Modal Elements for Dynamic Data
    const modalPlanName = document.getElementById('modal-plan-name');
    const modalPlanPrice = document.getElementById('modal-plan-price');
    const modalBillingCycle = document.getElementById('modal-billing-cycle');
    const modalTotalPrice = document.getElementById('modal-total-price');

    // Open Modal
    if (subscribeBtns) {
        subscribeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Get Plan Info from button's parent card
                const card = btn.closest('.pricing-card');
                const planName = card.querySelector('h3').innerText;

                let price, cycle;

                if (isYearlyBilling) {
                    const amount = card.querySelector('.price-yearly .amount').innerText;
                    price = `¥${amount}/yr`;
                    cycle = 'Yearly';
                    modalTotalPrice.innerText = `¥${amount}`;
                } else {
                    const amount = card.querySelector('.price-monthly .amount').innerText;
                    price = `¥${amount}/mo`;
                    cycle = 'Monthly';
                    modalTotalPrice.innerText = `¥${amount}`;
                }

                // Update Modal Content
                modalPlanName.innerText = `${planName} Plan`;
                modalPlanPrice.innerText = price;
                modalBillingCycle.innerText = cycle;

                modalOverlay.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            });
        });
    }

    // Close Modal
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';

        // Reset button state if needed
        confirmPaymentBtn.classList.remove('btn-loading');
        confirmPaymentBtn.disabled = false;
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Close on click outside
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }

    // Simulate Payment
    if (confirmPaymentBtn) {
        confirmPaymentBtn.addEventListener('click', function () {
            // Add loading state
            this.classList.add('btn-loading');
            this.disabled = true;

            // Simulate API call
            setTimeout(() => {
                alert('Payment Successful! Welcome to StepFun Coding Plan.');
                closeModal();
            }, 2000);
        });
    }

});
