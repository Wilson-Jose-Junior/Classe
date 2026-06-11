class Livro {
    constructor(titulo, autor, ano){
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
    }
    ExibirDetalhes(){
        return`📚 ${this.titulo} por ${this.autor} ${this.ano}`
    }
}
const livro1 = new Livro("titulo01", "autor01", 2000)
console.log(livro1.ExibirDetalhes())

module.exports = Livro