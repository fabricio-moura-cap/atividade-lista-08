let nomes = [];
document.getElementById("add").addEventListener("click", function() {
    let nome = document.getElementById("nome").value;
    if (nome) {
        nomes.push(nome);
        atualizarLista();
    }
});
function atualizarLista() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    for (let i = 0; i < nomes.length; i++) {
        let li = document.createElement("li");
        li.textContent = nomes[i];
        lista.appendChild(li);
    }
    document.getElementById("total").textContent = nomes.length;
}