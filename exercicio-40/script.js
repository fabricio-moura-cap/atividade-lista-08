let produtos = [];
document.getElementById("add").addEventListener("click", function() {
    let nome = document.getElementById("nome").value;
    let preco = parseFloat(document.getElementById("preco").value);
    let qtd = parseInt(document.getElementById("qtd").value);
    if (nome && !isNaN(preco) && !isNaN(qtd)) {
        produtos.push({ nome: nome, preco: preco, quantidade: qtd });
        atualizar();
    }
});
function atualizar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    for (let i = 0; i < produtos.length; i++) {
        let li = document.createElement("li");
        li.textContent = produtos[i].nome + " - R$ " + produtos[i].preco + " - " + produtos[i].quantidade + " un.";
        lista.appendChild(li);
    }
}