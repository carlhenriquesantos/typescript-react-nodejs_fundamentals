// Dio Banking

// Informar nome, número da conta, saldo
// Pode realizar depósitos e saques
abstract class Account {
    // atributos

    name: string
    // Read Only = Apenas leitura
    readonly accountNumber: number
    balance: number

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

const newAccount: Client = new Client("Angela", 1000, 500);
newAccount.accountNumber = 1001; // Tentativa de alterar o valor, mas está setado como readonly (apenas leitura)

// ou seja apenas console.log:
console.log(newAccount.accountNumber);

// instancia
console.log(newAccount);
console.log("=============================");