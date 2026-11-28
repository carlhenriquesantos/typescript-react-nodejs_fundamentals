// Dio Banking

// Informar nome, número da conta
// Pode realizar depósitos e saques

class Account {
    // atributos
    name: string
    accountNumber: number

    constructor(name: string, accountNumber: number){
        this.name = name
        this.accountNumber = accountNumber
    }

    //métodos
    deposit() {
        console.log("Depósito realizado!");
    }

    withDraw() {
        console.log("Saque realizado!");
    }
}

// instancia
const newAccount: Account = new Account("Angela", 1000);
console.log(newAccount);

// chamando metodo para depósito
newAccount.deposit();