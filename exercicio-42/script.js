document.getElementById("salvar").addEventListener("click", function() {
    let nome = document.getElementById("nome").value;
    localStorage.setItem("nomeUsuario", nome);
    document.getElementById("saudacao").textContent = "Olá, " + nome;
});
window.addEventListener("load", function() {
    let nome = localStorage.getItem("nomeUsuario");
    if (nome) document.getElementById("saudacao").textContent = "Olá, " + nome;
});