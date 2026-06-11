class Biblioteca{
    constructor(nome){
        this.nome = nome;
        this.livros = [];

    }
    AdicionarLivro(livro){
        this.livros.push(livro);
        console.log(`✔ Livro adicionado`)
    }
    ListarLivros(){
        console.log(this.livro)
    }
}
const biblioteca1 = new Biblioteca("Biblioteca Central")
biblioteca1.AdicionarLivro("livro01")
biblioteca1.ListarLivros()

module.exports = Biblioteca