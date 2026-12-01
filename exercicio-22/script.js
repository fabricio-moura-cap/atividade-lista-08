let numeros = [8, 3, 6, 1, 9, 2];
for (let i = 0; i < numeros.length - 1; i++) {
    let indiceMenor = i;
    for (let j = i + 1; j < numeros.length; j++) {
        if (numeros[j] < numeros[indiceMenor]) {
            indiceMenor = j;
        }
    }
    if (indiceMenor !== i) {
        let temp = numeros[i];
        numeros[i] = numeros[indiceMenor];
        numeros[indiceMenor] = temp;
    }
}
console.log(numeros); // [1, 2, 3, 6, 8, 9]
/*
i: percorre o array.
j: compara os elementos à frente.
indiceMenor: guarda o índice do menor encontrado.
*/