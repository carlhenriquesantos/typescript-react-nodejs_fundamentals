import {Account} from "./account"

// Classe Admin com herança da classe pai Account
export class Admin extends Account {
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

// instancia do classe filha admin
const adminAccount: Admin = new Admin("Carlos", 1001, 0);
console.log(adminAccount);
adminAccount.alterPassword();