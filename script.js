// 1. Selecionar os elementos necessários
const inputNome = document.getElementById('input-nome');
const inputTexto = document.getElementById('input-texto');
const inputImagem = document.getElementById('input-imagem');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnTheme = document.getElementById('btn-theme');
const containerCards = document.getElementById('container-cards');

// Avatar SVG padrão (funciona offline caso nenhuma foto seja selecionada)
const avatarPadrao = "data:image/svg+xml;utf8,<svg xmlns='http://w3.org' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23cbd5e1'/><circle cx='50' cy='38' r='18' fill='%2364748b'/><path d='M20 88 C20 65, 80 65, 80 88' fill='%2364748b'/></svg>";

// 2. Função do Modo Escuro
btnTheme.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

// 3. Função de Adicionar Card
btnAdicionar.addEventListener('click', () => {
  const nome = inputNome.value.trim();
  const texto = inputTexto.value.trim();
  const arquivoImagem = inputImagem.files[0];

  // Validar se os campos não estão vazios
  if (nome === '' || texto === '') {
    alert('Por favor, preencha o nome e o depoimento!');
    return;
  }

  // Cria a URL da imagem escolhida pelo usuário ou usa o avatar padrão
  const urlImagem = arquivoImagem 
    ? URL.createObjectURL(arquivoImagem) 
    : avatarPadrao;

  // Criar elemento div com a classe .card
  const card = document.createElement('div');
  card.classList.add('card');

  // Preencher conteúdo interno
  card.innerHTML = `
    <img src="${urlImagem}" alt="Foto de ${nome}">
    <h3>${nome}</h3>
    <p>"${texto}"</p>
  `;

  // Inserir no container
  containerCards.appendChild(card);

  // Limpar campos
  inputNome.value = '';
  inputTexto.value = '';
  inputImagem.value = '';
});
