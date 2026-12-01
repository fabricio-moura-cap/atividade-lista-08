let usuario = { nome: "Ana", idade: 22, curso: "Sistemas de Informação" };
localStorage.setItem("usuario", JSON.stringify(usuario));
let recuperado = JSON.parse(localStorage.getItem("usuario"));
console.log(recuperado);