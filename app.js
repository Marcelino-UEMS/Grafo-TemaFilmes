import { Grafo } from './grafo.js';

// Criar grafo de recomendações (sem relacionados)
const grafo = new Grafo();

// === Categorias ===
grafo.adicionarNo('Ação', 'categoria');
grafo.adicionarNo('Comédia', 'categoria');

// === Filmes ===
grafo.adicionarNo('John Wick', 'filme', {
  capa: '/imagens/matrix.jpg',
  ano: 2014,
});
grafo.adicionarNo('Matrix', 'filme', {
  capa: '/imagens/jhon.webp',
  ano: 1999,
});
grafo.adicionarNo('Se Beber, Não Case', 'filme', {
  capa: '/imagens/beber.jpg',
  ano: 2009,
});

// === Ligações Filme ↔ Categoria ===
grafo.adicionarAresta('John Wick', 'Ação');
grafo.adicionarAresta('Matrix', 'Ação');
grafo.adicionarAresta('Se Beber, Não Case', 'Comédia');
grafo.adicionarAresta('Forrest Gump', 'Drama');

// === Renderização estilo Netflix ===
const main = document.getElementById('map');
main.innerHTML = '';

// Renderizar categorias como seções
for (let no in grafo.info) {
  if (grafo.info[no].tipo === 'categoria') {
    const sec = document.createElement('section');
    sec.innerHTML = `<h2>${no}</h2><div class="row"></div>`;
    main.appendChild(sec);

    const filmes = grafo.relacionados(no, 'filme');
    const row = sec.querySelector('.row');

    filmes.forEach((filme) => {
      const { capa, ano } = grafo.info[filme].meta;
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<img src="${capa}" alt="${filme}"><p>${filme}</p>`;
      card.addEventListener('click', () => mostrarDetalhes(filme, no, ano));
      row.appendChild(card);
    });
  }
}

function mostrarDetalhes(filme, categoria, ano) {
  const box = document.getElementById('recomendacoes');
  box.innerHTML = `
    <h3>Detalhes do Filme</h3>
    <p><b>Título:</b> ${filme}</p>
    <p><b>Categoria:</b> ${categoria}</p>
    <p><b>Ano:</b> ${ano}</p>
  `;
}
