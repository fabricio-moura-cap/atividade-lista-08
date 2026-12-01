let produto = { nome: "Mouse", preco: 80, quantidade: 0 };
function verificar(prod) {
    return prod.quantidade > 0 ? "Disponível" : "Indisponível";
}
console.log(verificar(produto));