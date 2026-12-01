let quantidade = 3;
if (quantidade === 0) {
    console.log("Produto indisponível");
} else if (quantidade >= 1 && quantidade <= 5) {
    console.log("Estoque baixo");
} else {
    console.log("Produto disponível");
}