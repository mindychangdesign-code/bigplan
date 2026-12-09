document.getElementById('year').textContent = new Date().getFullYear();

var navToggle = document.querySelector('.menu-button-2');
var navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
  var closeMenu = function () {
    navMenu.removeAttribute('data-nav-menu-open');
    navToggle.classList.remove('w--open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  var toggleMenu = function () {
    var isOpen = navMenu.hasAttribute('data-nav-menu-open');
    if (isOpen) {
      closeMenu();
    } else {
      navMenu.setAttribute('data-nav-menu-open', '');
      navToggle.classList.add('w--open');
      navToggle.setAttribute('aria-expanded', 'true');
    }
  };

  navToggle.addEventListener('click', toggleMenu);
  navMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });
}
