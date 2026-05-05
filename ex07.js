const readline = require("readline-sync")
let g = readline.questionInt("Escolha um numero: ")
for (let i = 1; i<=10;++i ){
    console.log(`${g} x ${i} = ${g*i}`)
}