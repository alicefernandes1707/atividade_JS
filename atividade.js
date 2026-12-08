// 01°) Questão
let idade = 5;

if (idade > 0 && idade <=11){
    console.log("Você criança.");
}else if (idade >=12 && idade <=17){
    console.log("Você é adolescente.");
}else if (idade >=18 && idade <=59){
    console.log("Você é adulto.");
    console.log("Você é maior de idade.");
}else if (idade >= 60){
    console.log("Você é idoso.");
}else{
    console.log("Idade inválida.");
}

console.log("------------------------------------------------------")

// 02°) Questão
let n1 = 10;
let n2 = 8;
let n3 = 9;
let media = (n1 + n2 + n3)/3

if(media >= 7){
    console.log("Aprovado.");
}else{
    console.log("Reprovado.");
}

console.log("------------------------------------------------------")

// 03°) Questão
let senha = 1234567;

if (senha.length == 0){
    console.log("Senha não informada.");
}else if (senha.length < 6){
    console.log("Senha fraca.");
}else if (senha.length >= 6 && senha.length <=9){
    console.log("Senha média.");
}else{
    console.log("Senha forte.");
}

console.log("------------------------------------------------------")

// 04°) Questão
let dia = 4;

switch (dia) {
    case 1:
        console.log("Domingo.");
        break;
    case 2:
        console.log("Segunda-feira.");
        break;
    case 3:
        console.log("Terca-feira.");
        break;
    case 4:
        console.log("Quarta-feira.");
        break;
    case 5:
        console.log("Quinta-feira.");
        break;
    case 6:
        console.log("Sexta-feira.");
        break;
    case 7:
        console.log("Sábado.");
    default:
        console.log("Dia inválido.");
}

console.log("------------------------------------------------------")

// 05°) Questão
let valor = 300;
let desconto;

if (valor > 200){
    desconto = valor * 0.1
    console.log ("Desconto: " + desconto + " reais.");
}else{
    console.log("Não tem desconto.");
}

console.log("------------------------------------------------------")

// 06°) Questão
let temp = 32;
let frio;
let ameno;
let quente;

if (temp < 15){
    console.log("Clima frio");
}else if(temp >=15 && temp <=25){
    console.log("Clima ameno");
}else{
    console.log("Clima quente");
}

console.log("------------------------------------------------------")

// 07°) Questão
let horas = 0;

if (horas > 0 && horas <=2){
    console.log("Total: 10,00 reais");
}else if (horas > 2){
    console.log("Total: 20,00 reais");
}else{
    console.log("Valor inválido");
}

console.log("------------------------------------------------------")

// 08°) Questão
let num = 3;

if (num % 2 == 0){
    console.log("Número par");
}else{
    console.log("Número ímpar");
}

console.log("------------------------------------------------------")

// 09°) Questão
let peso = 50;
let altura = 1.58;
let IMC = peso / (altura*altura);

if (IMC < 18.5){
    console.log("Abaixo do peso");
}else if(IMC >= 18.5 && IMC <= 25){
    console.log("Peso normal");
}else if(IMC > 25 && IMC <= 30){
    console.log("Sobrepeso");
}else{
    console.log("Obesidade");
}

console.log("------------------------------------------------------")

// 10°) Questão
let num1 = 2;
let num2 = 5;
let op = "*"; 

switch (op){
    case "+":
    console.log("Soma: " + (num1 + num2));
    break;

    case "-":
    console.log("Subtração: " + (num1 - num2));
    break;

    case "*":
    console.log("Multiplicação: " + (num1 * num2));
    break;

    case "/":
    if(num2 != 0){
        console.log("Divisão: " + (num1 / num2));
    }else{
        console.log("Não é possível fazer a divisão.")
    }
    break;

    default:
    console.log("Inválido.")
    break;
}

console.log("------------------------------------------------------")

// 11°) Questão
let id = 19;
let ingresso = true;

if(id >= 18 && ingresso == true){
    console.log("Acesso permitido.");
}else{
    console.log("Acesso negado.");
}

console.log("------------------------------------------------------")

// 12°) Questão
let assinatura = true;
let compra = 150;
let frete = 20;

if (compra >= 150 || assinatura == true){
    console.log("Frete grátis");
}else{
    console.log("Total: " + (compra + frete));
}

console.log("------------------------------------------------------")

// 13°) Questão
let SENHA = 123456789;
let usuario = "adm";

if (usuario = "adm" && senha == 123456789){
    console.log("Acesso liberado.");
}else{
    console.log("Usuário ou senha incorretos.");
}