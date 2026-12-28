const janela = document.querySelector('#tela-cheia');
const fotoGrande = janela.querySelector('img');

document.querySelectorAll('.polaroides a, .grade a').forEach(function (link) {
  link.addEventListener('click', function (evento) {
    evento.preventDefault();
    fotoGrande.src = link.href;
    fotoGrande.alt = link.querySelector('img').alt;
    janela.showModal();
  });
});
