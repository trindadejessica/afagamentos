// Comparador antes/depois: um controlo de intervalo invisível por cima das fotos
// (funciona com rato, toque e teclado) move a linha e recorta a foto "depois".
document.querySelectorAll('.comparar').forEach(c => {
  const r = c.querySelector('input');
  const mover = () => c.style.setProperty('--pos', r.value + '%');
  r.addEventListener('input', mover);
  mover();
});
