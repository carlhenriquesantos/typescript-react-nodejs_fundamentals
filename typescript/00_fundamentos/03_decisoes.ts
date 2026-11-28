const num: number = 15;

if(num > 15) {
    console.log("Número maior que 15");
} else if (num === 15) {
    console.log("Número igual a 15");
} else {
    console.log("Número menor que 15");
}

// outra versão com objetos literais:

const tiposDeUsuarios = {
    admin: "Seja bem vindo Admin!",
    professor: "Login como professor!",
    student: "Você pode visualizar."
}

function validacaoUsuario(usuario: string){
    console.log(tiposDeUsuarios[usuario as keyof typeof tiposDeUsuarios]); // definindo que a contante é usada com key(chave) para o type "tiposDeUsuarios"
}

const usuario = "admin";

validacaoUsuario(usuario);