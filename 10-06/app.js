//INPORTS
const Usuario = require('./usuario')
const Livro   = require('./livro') 
const Biblioteca = require('./biblioteca')

//USUARIO
const usuario1 =  new Usuario("Marcos", 45, "Professor")
//LIVRO
const livro1 = new Livro("Titulo01", "Autor01", 2000)
// BIBLIOTECA
const biblioteca = new Biblioteca("Biblioteca Central")

//ADD LIVRO
biblioteca.adicionarLivro(livro1)

//INFO USUARIO
console.log(usuario1.exibirInfo())

biblioteca.listarLivros()