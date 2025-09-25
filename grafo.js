export class Grafo {
  constructor() {
    this.adj = {}; // lista de adjacência
    this.info = {}; // informações extras (tipo, dados do nó)
  }

  adicionarNo(nome, tipo, meta = {}) {
   
  }

  adicionarAresta(a, b, tipo = 'relacao') {
    
  }

  relacionados(no, filtroTipo = null) {
    if (!this.adj[no]) return [];
    return this.adj[no]
      .map((e) => e.destino)
      .filter((dest) => !filtroTipo || this.info[dest].tipo === filtroTipo);
  }
}
