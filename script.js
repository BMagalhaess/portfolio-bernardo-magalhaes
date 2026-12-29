// Menu do celular, sombra do topo ao rolar, surgimento das seções,
// brilho que segue o mouse nos cards e inclinação leve no painel do topo.
document.addEventListener('DOMContentLoaded', function () {
  var botao = document.getElementById('menu-botao');
  var menu = document.getElementById('menu');
  if (botao && menu) {
    botao.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      botao.textContent = aberto ? '✕' : '☰';
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('aberto');
        botao.setAttribute('aria-expanded', 'false');
        botao.textContent = '☰';
      });
    });
  }

  var topo = document.querySelector('.topo');
  window.addEventListener('scroll', function () {
    if (topo) topo.classList.toggle('rolou', window.scrollY > 24);
  }, { passive: true });

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.revelar').forEach(function (el) { observador.observe(el); });

  document.querySelectorAll('.projeto').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  });

  var painel = document.querySelector('.hero-painel');
  if (painel && window.matchMedia('(hover: hover)').matches) {
    painel.addEventListener('pointermove', function (e) {
      var r = painel.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      painel.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg)';
    });
    painel.addEventListener('pointerleave', function () { painel.style.transform = ''; });
  }
});
