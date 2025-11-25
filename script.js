// MOBILE NAV TOGGLE (ready for mobile menu)
const nav = document.querySelector('.nav');
const mobileToggle = document.querySelector('.mobile-toggle');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });
}


// FUTURE: Card slider or animations
console.log("JS Loaded Successfully!");
 