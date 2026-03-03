import { dividir } from "./divisao.js"
import { multiplicar } from "./multiplicacao.js"
import { somar } from "./soma.js"
import { subtrair } from "./subtracao.js"

const num1 = document.querySelector("#num1")
const num2 = document.querySelector("#num2")
const resp = document.querySelector("#resp")

document.querySelector("#btnSomar").addEventListener("click", () => {
    resp.innerHTML = somar(Number(num1.value), Number(num2.value))
})

document.querySelector("#btnSubtrair").addEventListener("click", () => {
    resp.innerHTML = subtrair(Number(num1.value), Number(num2.value))
})

document.querySelector("#btnMultiplicar").addEventListener("click", () => {
    resp.innerHTML = multiplicar(Number(num1.value), Number(num2.value))
})

document.querySelector("#btnDividir").addEventListener("click", () => {
    resp.innerHTML = dividir(Number(num1.value), Number(num2.value))
})






