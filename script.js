// Amazon Clone JavaScript

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchIcon = document.querySelector('.search-icon');

searchIcon.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        alert(`Searching for: ${query}`);
        // In a real app, this would redirect to search results
    } else {
        alert('Please enter a search term');
    }
});

// Cart functionality (simple)
const cart = document.querySelector('.nav-cart');
let cartCount = 0;

cart.addEventListener('click', () => {
    alert(`Cart has ${cartCount} items`);
});

// Add to cart for boxes (example)
const boxes = document.querySelectorAll('.box');
boxes.forEach(box => {
    box.addEventListener('click', () => {
        cartCount++;
        alert('Added to cart!');
    });
});

// Sign in
const signin = document.querySelector('.nav-signin');
signin.addEventListener('click', () => {
    alert('Sign in functionality not implemented');
});

// Address
const address = document.querySelector('.nav-address');
address.addEventListener('click', () => {
    alert('Change delivery address');
});