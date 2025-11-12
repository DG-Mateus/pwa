document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  const sobrenome = document.getElementById('sobrenome').value;

  const resp = await fetch('/api/fila/entrar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, sobrenome })
  });
  const data = await resp.json();
  document.getElementById('info').innerHTML =
    `🎫 Seu número: <b>${data.ticket}</b><br>Posição: ${data.posicao}`;
});
