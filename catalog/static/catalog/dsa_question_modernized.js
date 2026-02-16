// ============================================
// CodityViz - Modernized DSA Question Page JS
// ============================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // NAVIGATION DROPDOWN
    // ============================================
    const dropdownBtn = document.getElementById('dropdownBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const chevron = document.getElementById('chevron');

    if (dropdownBtn) {
        // Toggle dropdown on button click
        dropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownMenu.classList.toggle('show');
            chevron.classList.toggle('rotate');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!dropdownBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('show');
                chevron.classList.remove('rotate');
            }
        });

        // Close dropdown when clicking on menu items
        const dropdownItems = document.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', () => {
                dropdownMenu.classList.remove('show');
                chevron.classList.remove('rotate');
                console.log('Selected:', item.textContent);
            });
        });
    }

    // ============================================
    // MOBILE MENU
    // ============================================
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // Implement mobile menu logic here
            alert('Mobile menu - implement as needed');
        });
    }

    // ============================================
    // MODAL INTERACTION
    // ============================================
    const modalOverlay = document.getElementById('modalOverlay');
    const btnYes = document.getElementById('btnYes');
    const btnNo = document.getElementById('btnNo');
    const mainContent = document.getElementById('mainContent');
    const footer = document.getElementById('footer');

    // "Yes" button - Show main content
    btnYes.addEventListener('click', () => {
        // Hide modal
        modalOverlay.classList.add('hidden');
        
        // Show main content and footer
        mainContent.classList.remove('hidden');
        footer.classList.remove('hidden');
        
        // Smooth scroll to top
        window.scrollTo({ 
            top: 0, 
            behavior: 'smooth' 
        });
        
        console.log('User knows patterns - proceeding to selection');
    });

    // "No" button - Redirect to learning page
    btnNo.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
        mainContent.classList.remove('hidden');
        footer.classList.remove('hidden');

        console.log('NO clicked → unlocking content');

});


    // Prevent modal close on overlay click (force user to choose)
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            // Shake animation to indicate they need to make a choice
            const modalContainer = document.querySelector('.modal-container');
            modalContainer.style.animation = 'none';
            
            setTimeout(() => {
                modalContainer.style.animation = 'shake 0.5s';
            }, 10);
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
            btnYes.click(); // Simulate "Yes" click
        }
    });

    // ============================================
    // PATTERN CARD INTERACTIONS
    // ============================================
    const patternCards = document.querySelectorAll('.pattern-card');

    patternCards.forEach(card => {
        card.addEventListener('click', function() {
            const patternName = this.querySelector('.pattern-name').textContent;
            
            console.log(`Selected pattern: ${patternName}`);
            
            // Visual feedback - scale down
            this.style.transform = 'scale(0.97)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In production, navigate to pattern-specific page
            // window.location.href = `/patterns/${patternName.toLowerCase().replace(' ', '-')}`;
            
            // For demo
            alert(`Loading ${patternName} problems...`);
        });

        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ============================================
    // DATA STRUCTURE CARD INTERACTIONS
    // ============================================
    const dsCards = document.querySelectorAll('.ds-card');

    dsCards.forEach(card => {
        card.addEventListener('click', function() {
            const dsName = this.querySelector('.ds-name').textContent;
            
            console.log(`Selected data structure: ${dsName}`);
            
            // Visual feedback - scale down
            this.style.transform = 'scale(0.97)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // In production, navigate to data structure-specific page
            // window.location.href = `/data-structures/${dsName.toLowerCase().replace(' ', '-')}`;
            
            // For demo
            alert(`Loading ${dsName} problems...`);
        });

        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });

    // ============================================
    // ANIMATION UTILITIES
    // ============================================
    
    // Add shake animation for modal
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0) translateY(-30px) scale(0.95); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-8px) translateY(-30px) scale(0.95); }
            20%, 40%, 60%, 80% { transform: translateX(8px) translateY(-30px) scale(0.95); }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================
    
    // Debounce function for scroll events (if needed)
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Example: Add scroll animations (optional)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe cards for scroll animations
    const allCards = document.querySelectorAll('.pattern-card, .ds-card');
    allCards.forEach(card => {
        // Initial state for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        // Observe
        observer.observe(card);
    });

    // ============================================
    // ANALYTICS (Optional)
    // ============================================
    
    // Track card clicks for analytics
    function trackCardClick(type, name) {
        console.log(`Analytics: ${type} clicked - ${name}`);
        
        // In production, send to analytics service
        // Example: gtag('event', 'card_click', { card_type: type, card_name: name });
    }

    // ============================================
    // INITIALIZATION COMPLETE
    // ============================================
    console.log('CodityViz DSA Question Page - Initialized ✓');
});
