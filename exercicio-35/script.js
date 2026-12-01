let textoJSON = '{"nome":"Mouse","preco":80,"quantidade":10}';
let obj = JSON.parse(textoJSON);
console.log(obj.nome);
console.log(obj.preco);