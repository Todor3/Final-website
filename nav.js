// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const mainNavUl = document.querySelector('.main-nav ul');

    if (hamburger && mainNavUl) {
        hamburger.addEventListener('click', () => {
            // Toggle the active class on the ul to show/hide it
            mainNavUl.classList.toggle('active');
            
            // Toggle an active class on hamburger to possibly animate it later
            hamburger.classList.toggle('active');
        });
    }
});
