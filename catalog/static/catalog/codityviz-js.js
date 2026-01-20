// Desktop Dropdown
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');
const chevron = document.getElementById('chevron');

dropdownBtn.addEventListener('click', () => {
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
    });
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const closeIcon = document.getElementById('closeIcon');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Mobile Dropdown
const mobileDropdownBtn = document.getElementById('mobileDropdownBtn');
const mobileDropdownItems = document.getElementById('mobileDropdownItems');
const mobileChevron = document.getElementById('mobileChevron');

mobileDropdownBtn.addEventListener('click', () => {
    mobileDropdownItems.classList.toggle('hidden');
    mobileChevron.classList.toggle('rotate');
});

// Optional: Close mobile menu when clicking on dropdown items
const mobileItems = document.querySelectorAll('.mobile-dropdown-item');
mobileItems.forEach(item => {
    item.addEventListener('click', () => {
        // You can add navigation logic here
        console.log('Selected:', item.textContent);
    });
});

// Optional: Button click handlers
const btnPrimary = document.querySelector('.btn-primary');
const btnSecondary = document.querySelector('.btn-secondary');

btnPrimary.addEventListener('click', () => {
    console.log('Start Visualizing clicked');
    // Add your navigation/logic here
});

btnSecondary.addEventListener('click', () => {
    console.log('Browse Data Structures clicked');
    // Add your navigation/logic here
});