/**
 * Main Application Entry Point
 */

import { initMenu } from './menu.js';
import { initCarousel } from './carousel.js';
import { initAnimations } from './animations.js';
import { initBookingForm } from './form.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initMenu();
    initCarousel();
    initAnimations();
    initBookingForm();

    // Sticky Header
    const header = document.getElementById('main-header');
    const headerLinks = document.querySelectorAll('#main-header nav a');
    const logo = document.querySelector('#main-header .logo-text');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('glass', 'shadow-lg'); // Use 'glass' (whiteish) instead of 'glass-dark'
            header.classList.remove('bg-transparent', 'text-white');
            header.classList.add('text-ubuntu-blue');
        } else {
            header.classList.remove('glass', 'shadow-lg', 'text-ubuntu-blue');
            header.classList.add('bg-transparent', 'text-white');
        }
    });

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-10');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-10');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    console.log('Ubuntu Travels loaded 🚀');
});
