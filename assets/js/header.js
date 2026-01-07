const header = document.querySelector("header");

window.addEventListener ("scroll", function() {
    header.classList.toggle ("sticky", window.scrollY > 0);
});

let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('open');
};

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('open');
};

const sr = ScrollReveal ({
    distance: '40px',
    duration: 1000,
    delay: 200,
    reset: false
})
sr.reveal('.home-text, .blog-header', {delay:50, origin:'top'});
sr.reveal('.home-img,', {delay:150, origin:'bottom'});
sr.reveal('.features, .product, .cta, .content, .contact, .blog-card', {delay:50, origin:'top'});