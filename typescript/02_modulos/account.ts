// Dio Banking

// Informar nome, número da conta, saldo
// Pode realizar depósitos e saques

// Classe abstrata: Não é possivel criar uma instancia diretamente de uma classe abstrata
// Utilizada para definir atributos e métodos que serão usadas em comum em classes filhas como a Client e a Admin
export abstract class Account {
    // atributos
    name: string
    accountNumber: number
    balance: number

    constructor(name: string, accountNumber: number, balance: number){
        this.name = name
        this.accountNumber = accountNumber
        this.balance = balance
    }

    //métodos
    deposit() {
        console.log("Depósito realizado!");
    }

    withDraw() {
        console.log("Saque realizado!");
    }
}
