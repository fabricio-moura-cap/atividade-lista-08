let produtos = [];

function carregar() {
    let dados = localStorage.getItem("produtos");
    if (dados) {
        produtos = JSON.parse(dados);
        atualizar();
    }
}
function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}
function atualizar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    for (let i = 0; i < produtos.length; i++) {
        let li = document.createElement("li");
        li.textContent = produtos[i].nome + " - R$ " + produtos[i].preco + " - " + produtos[i].quantidade + " un.";
        lista.appendChild(li);
    }
}
document.getElementById("add").addEventListener("click", function() {
    let nome = document.getElementById("nome").value;
    let preco = parseFloat(document.getElementById("preco").value);
    let qtd = parseInt(document.getElementById("qtd").value);
    if (nome && !isNaN(preco) && !isNaN(qtd)) {
        produtos.push({ nome: nome, preco: preco, quantidade: qtd });
        salvar();
        atualizar();
    }
});
window.addEventListener("load", carregar);