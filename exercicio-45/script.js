let produtos = [];

function carregar() {
    let dados = localStorage.getItem("produtosLista08");
    if (dados) {
        produtos = JSON.parse(dados);
    }
    atualizar();
}

function salvar() {
    localStorage.setItem("produtosLista08", JSON.stringify(produtos));
}

function atualizar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    let totalEstoque = 0;
    for (let i = 0; i < produtos.length; i++) {
        let p = produtos[i];
        let li = document.createElement("li");
        li.textContent = p.nome + " - R$ " + p.preco.toFixed(2) + " - " + p.quantidade + " unidades";
        lista.appendChild(li);
        totalEstoque += p.preco * p.quantidade;
    }
    document.getElementById("totalProdutos").textContent = produtos.length;
    document.getElementById("totalEstoque").textContent = totalEstoque.toFixed(2);
}

document.getElementById("add").addEventListener("click", function() {
    let nome = document.getElementById("nome").value.trim();
    let preco = parseFloat(document.getElementById("preco").value);
    let qtd = parseInt(document.getElementById("qtd").value);

    if (!nome || isNaN(preco) || isNaN(qtd) || preco <= 0 || qtd < 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    produtos.push({ nome: nome, preco: preco, quantidade: qtd });
    salvar();
    atualizar();

    document.getElementById("nome").value = "";
    document.getElementById("preco").value = "";
    document.getElementById("qtd").value = "";
});

window.addEventListener("load", carregar);