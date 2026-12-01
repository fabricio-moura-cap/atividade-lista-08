let produto = {
    nome: "Notebook",
    preco: 3500,
    quantidade: 5,
    calcularTotal: function() {
        return this.preco * this.quantidade;
    }
};
console.log(produto.calcularTotal());
// this refere-se ao próprio objeto.