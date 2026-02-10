//tipos de dados

//o tipo define oq pode ser feito com o valor


//String - textos
//number - numeros
//boolean - true or false
//object - obejtos que agrupam informções
//array - lista de valores
//null - vazio
//underfined - quando algo não foi definido
//------------------------------------------------------------------------------------------------//

//string
//sempre é escrito com ("" ou '')

let nome = "Matheus"
let mensagem = "Theus"

console.log (nome)
console.log (mensagem)


console.log ("---------------------------------------------------------------------")
console.log (typeof nome)

console.log ("----------------------------------------------------------------------------")


let saudação = "Olá " + nome + "!"
console.log (saudação)

console.log ("----------------------------------------------------------------------------")

//Cria uma variavel cidade e armazena o nome de uma cidade

let cidade = "Guarulhos"
console.log("Eu moro em " + cidade + ".")

console.log ("----------------------------------------------------------------------------")

//template String
console.log (`Eu moro em ${cidade}.`);

console.log ("----------------------------------------------------------------------------")

let idade = 17
let altura = 1.75

console.log (idade)
console.log (altura)
console.log (typeof idade)

console.log ("----------------------------------------------------------------------------")

let soma = 10 + 5
console.log (soma)

console.log ("----------------------------------------------------------------------------")

//crie uma variavel ano atual e ano de nascimento
 let anoAtual = 2026
 let anoNascimento = 2008
 let old = anoAtual - anoNascimento

 console.log ("Sua idade é: ", old)

 //bolean
 let maiorDeIdade = true
 let menorDeIdade = false
 console.log(maiorDeIdade)
 console.log(menorDeIdade)

 let idade1 = 20
 let podeDirigir = idade1 >=18
 console.log (podeDirigir)

 console.log ("----------------------------------------------------------------------------")

let pessoa = {
    nome: "andre",
    idade: 17,
    cidade: "Mogi das Cruzes"
}
console.log (pessoa.nome)
console.log (pessoa.idade)
console.log (pessoa.cidade)