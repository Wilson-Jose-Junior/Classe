class Usuario {

    constructor(nome, idade){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
    exibirInfo(){
        return `usuario:  ${this.nome} idade: ${this.idade}`
    }
    exibirLivro(){
        return `${this.nome} pegou um livro emprestado`
    }
}
//const Usuario1 = new Usuario1("nome", "autor", 2000)
//console.log(Usuario1.exibirInfo())