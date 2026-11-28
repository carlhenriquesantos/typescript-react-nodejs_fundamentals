// ========== Arrays tipados =============

const minhaLista: Array<number> = [1, 2, 3, 4];

// ou

const lista2: number[] = [1, 2, 3, 4];

// Trazer a primeira posicao dos arrays:
console.log(minhaLista[0]);
console.log(lista2[0]);
console.log("=======================");

// =========== Manipulação de Arrays ============

// Saber quantos elementos existem no array:
console.log(minhaLista.length);
console.log("=======================");

// Adicionar na ultima posicao:
lista2.push(5);
console.log(lista2);
console.log("=======================");

// Remover o ultimo elemento:
lista2.pop();
console.log(lista2);
console.log("=======================");

// Buscar um elemento:
const buscaNum = minhaLista.find(num => num === 2); // Definindo cada elemento do array como "num" e exibindo "num" quando o valor for igual a 2
console.log(buscaNum);
console.log("=======================");

// Buscar mais de um elemento:
const buscaNum2 = minhaLista.forEach(num => console.log(num)); // Definindo cada elemento do array como "num" e para cada valor print o num
console.log("=======================");

// ou

minhaLista.map(num => console.log(num));
console.log("=======================");

// map funciona melhor com funcoes assincronas e é mais rápido que o forEach

const buscaNum3 = minhaLista.forEach(num => {
    if(num > 2){
        console.log(num);
    }
});
console.log("=======================");