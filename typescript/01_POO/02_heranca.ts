// Dio Banking

// Informar nome, número da conta, saldo
// Pode realizar depósitos e saques

// Classe abstrata: Classe que não poder ser instaciada diretamente, apenas herdada por outra classe
// Utilizada para definir atributos e métodos que serão usadas em comum em classes filhas como a Client e a Admin
abstract class Account {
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

// Classe Cliente com herança da classe pai Account
class Client extends Account {
    privilegedAccess: boolean
    
    constructor(name: string, accountNumber: number, balance: number){
        super(name, accountNumber, balance)
        this.privilegedAccess = false
    }
    
    levelAccess() {
        console.log(this.privilegedAccess);
    }
}

// Classe Admin com herança da classe pai Account
class Admin extends Account {
    privilegedAccess: boolean

    constructor(name: string, accountNumber: number, balance: number){
        super(name, accountNumber, balance)
        this.privilegedAccess = true
    }

    levelAccess() {
        console.log(this.privilegedAccess);
    }

    alterPassword() {
        console.log("Senha alterada.");
    }
}

// instancia
const newAccount: Client = new Client("Angela", 1000, 500);
console.log(newAccount);

// chamando metodo para depósito
newAccount.deposit();

console.log("====================================");
// instancia do classe filha admin
const adminAccount: Admin = new Admin("Carlos", 1001, 0);
console.log(adminAccount);
adminAccount.alterPassword();