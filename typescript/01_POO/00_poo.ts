// ========= Programação Orientada a Objetos (POO) =========

// Criação de multiplos objetos de forma clássica, sem instanciamento de classes:
const user = {
    name: "Carlos",
    age: 24,
    showName(){ // método mostrar nome
        console.log(this.name);
    }
}

const otherUser = {
    name: "Angela",
    age: 24,
    showName(){ // método mostrar nome
        console.log(this.name);
    }
}

user.showName();
otherUser.showName();
console.log("=========================");
// ↑↑ A criação de novos objetos é manual e repetitiva


// POO com uso de classes
class User {
    name: string = "Carlos"
    age: number = 24
    
    showName() {
        console.log(this.name);
    }
}

const userWithClass = new User();
userWithClass.showName();
console.log("=========================");

// POO com uso de classes com metodo construtor
class UserWithConstrutor {

    name: string = "";
    age: number = 0;
    
    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }

    showInfo() {
        console.log(this.name);
        console.log(this.age);
    }
}

const userWithConstrutor: UserWithConstrutor = new UserWithConstrutor("Maria", 24);
userWithConstrutor.showInfo();