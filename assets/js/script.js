function abrirModal(nome, sexo, idade, descricao) {
  document.getElementById('modal').style.display = 'flex';
  document.getElementById('modal-nome').textContent = nome;
  document.getElementById(
    'modal-info'
  ).innerHTML = `Sexo: ${sexo}<br>Idade: ${idade}<br>${descricao}`;

  document.getElementById('modal-nome').style.color = '#203d19'; // Nome em azul
  document.getElementById('modal-info').style.color = '#427a36'; // Informações em verde
}
function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}
