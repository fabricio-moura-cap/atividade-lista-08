let produtos = [
    { nome: "Notebook", preco: 3500 },
    { nome: "Mouse", preco: 80 }
];
let json = JSON.stringify(produtos);
let original = JSON.parse(json);
console.log(original);