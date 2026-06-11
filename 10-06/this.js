const carro ={

    marca: "Mercedes",
    modelo: 100,
    ano: 2021,
    mostrarInfo: function(){
        return `Carro:  ${this.marca} ${this.modelo}`;
    }
}
console.log(carro.mostrarInfo());