const alvo = new Date('2026-06-27T19:00:00-03:00').getTime();
function atualizarContador(){
  const agora = new Date().getTime();
  const dist = Math.max(0, alvo - agora);
  const dias = Math.floor(dist / (1000 * 60 * 60 * 24));
  const horas = Math.floor((dist / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((dist / (1000 * 60)) % 60);
  const segundos = Math.floor((dist / 1000) % 60);
  document.getElementById('dias').textContent = String(dias).padStart(2,'0');
  document.getElementById('horas').textContent = String(horas).padStart(2,'0');
  document.getElementById('minutos').textContent = String(minutos).padStart(2,'0');
  document.getElementById('segundos').textContent = String(segundos).padStart(2,'0');
}
atualizarContador();
setInterval(atualizarContador,1000);
