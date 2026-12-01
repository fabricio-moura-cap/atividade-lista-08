let produtos = [
    { nome: "Notebook", preco: 3500, quantidade: 2 },
    { nome: "Mouse", preco: 80, quantidade: 10 },
    { nome: "Teclado", preco: 150, quantidade: 5 }
];
let total = 0;
for (let i = 0; i < produtos.length; i++) {
    total += produtos[i].preco * produtos[i].quantidade;
}
console.log("Total: R$ " + total.toFixed(2)); // 8550.00