// Dio Banking

// Informar nome, número da conta, saldo
// Pode realizar depósitos e saques

// Classe abstrata: Não é possivel criar uma instancia diretamente de uma classe abstrata
// Utilizada para definir atributos e métodos que serão usadas em comum em classes filhas como a Client e a Admin
abstract class Account {
    // atributos

    // Com private, a alteração só é permitida via métodos de classe
    private name: string
    private accountNumber: number
    private balance: number

    constructor(name: string, accountNumber: number, balance: number){
        this.name = name
        this.accountNumber = accountNumber
        this.balance = balance
    }

    //métodos
    deposit(): void {
        console.log("Depósito realizado!");
    }

    withDraw(): void {
        console.log("Saque realizado!");
    }

    setname(name: string): void {
        this.name = name
        console.log("Nome alterado com sucesso!");
    }

    getName(): string {
        return this.name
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

// instancia
const newAccount: Client = new Client("Angela", 1000, 500);
console.log(newAccount);
console.log("=============================");

// alteração sem o private:
// newAccount.name = "Angela Santiago";

// alteração com private, via método de classe (boas práticas):
newAccount.setname("Angela Santiago");
console.log(newAccount);

console.log("=============================");
console.log(
    newAccount.getName()
);