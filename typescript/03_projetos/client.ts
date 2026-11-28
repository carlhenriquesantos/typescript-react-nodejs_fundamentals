import {Account} from "./account"

// Classe Cliente com herança da classe pai Account
export class Client extends Account {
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

// chamando metodo para depósito
newAccount.deposit();