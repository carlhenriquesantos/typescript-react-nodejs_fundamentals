// JavaScript

// const pessoa = {
//     nome: "Angela",
//     idade: 24
// }
   
// ============================
// TypeScript
interface Pessoa {
    nome: string,
    idade: number,
    profissao?: string // a ? torna opcional
}

let pessoa: Pessoa = {
    nome: "Angela",
    idade: 24
}

pessoa = {
    nome: "Angela",
    idade: 24,
    profissao: "Estagiária"
}

// =============================
// Tipagem de arrays
let arrayNum: number[] = [
    1, 2, 3
]

// ou

let arrayString: Array<string> = [
    "Carlos", "Angela"
]