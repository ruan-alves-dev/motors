
const hamburger = document.querySelector('.btn-hamburger');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {

    navbar.classList.toggle('menu-open');

    const menuAberto = navbar.classList.contains('menu-open');

    hamburger.setAttribute('aria-expanded', menuAberto);

});
