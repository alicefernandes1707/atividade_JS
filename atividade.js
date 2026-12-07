//01°) Questão
let idade = 5;

if (idade > 0 && idade <=11){
    console.log("Você criança");
}else if (idade >=12 && idade <=17){
    console.log("Você é adolescente");
}else if (idade >=18 && idade <=59){
    console.log("Você é adulto");
    console.log("Você é maior de idade");
}else if (idade >= 60){
    console.log("Você é idoso");
}else{
    console.log("Idade inválida");
}

console.log("------------------------------------------------------")

//02°) Questão
let n1 = 10;
let n2 = 8;
let n3 = 9;
let media = (n1 + n2 + n3)/3

if(media >= 7){
    console.log("Aprovado");
}else{
    console.log("Reprovado");
}

console.log("------------------------------------------------------")

//03°) Questão
let senha = 1234567;

if (senha.length == 0){
    console.log("Senha não informada");
}else if (senha.length < 6){
    console.log("senha fraca")
}else if (senha.length >= 6 && senha.length <=9){
    console.log("senha média")
}else{
    console.log("senha forte")
}

console.log("------------------------------------------------------")

//04°) Questão

let dia = 4;

switch (dia) {
    case 1:
        console.log("Domingo");
        break;
    case 2:
        console.log("Segunda-feira");
        break;
    case 3:
        console.log("Terca-feira");
        break;
    case 4:
        console.log("Quarta-feira");
        break;
    case 5:
        console.log("Quinta-feira");
        break;
    case 6:
        console.log("Sexta-feira");
        break;
    case 7:
        console.log("Sábado");
    default:
        console.log("Dia inválido");
}

console.log("------------------------------------------------------")

//05°) Questão
