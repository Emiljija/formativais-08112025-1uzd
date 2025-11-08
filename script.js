const userInput = document.getElementById("userInput");
const calc = document.getElementById("calc");
const result = document.getElementById("result");

calc.addEventListener("click", calcFunc);

function calcFunc() {
    result.innerText = "Rīņķa līnijas garums: " + userInput.value * 2 * Math.PI + "\nRīņķa laukums: " + userInput.value ** 2 * Math.PI;
}