 function addNum(num1, num2) {
    return num1 + num2;
 }

 function subtractNum(num1, num2) {
    return num1 - num2;
 }

 function multiplyNum(num1, num2) {
    return num1 * num2;
 }

 function divideNum(num1, num2) {
    return num1 / num2;
 }
 let justCalculated = false;
 let num1 = "";
 let operator = "";
 let num2 = "";

 function operate(operator, num1, num2) {
    if(operator === "+") {
        return addNum(num1, num2);
    } else if (operator === "-") {
        return subtractNum(num1, num2)
    } else if(operator === "*") {
        return multiplyNum(num1, num2);
    } else if(operator === "/") {
        return divideNum(num1, num2)
    }
}
const display = document.querySelector("#display");
 const buttons = document.querySelectorAll(".digit");
 
buttons.forEach((button) => {
button.addEventListener("click", (event) => {
 if(justCalculated === true) {
    num1 = "";
    num2 = "";
    operator = "";
    justCalculated = false;
 }

 if(operator === ""){
    num1 = num1 + button.textContent.trim();
    display.value = num1
 } else {
    num2 = num2 + button.textContent.trim();
    display.value = num2
 }
})
})
const operators = document.querySelectorAll(".operator");
operators.forEach((opButton) => {
    opButton.addEventListener("click", (event) => {
        if(num1 !== "" && operator !== "" && num2 !== "") {
            const result = operate(operator, Number(num1), Number(num2));
            display.value = result;
            num1 = result;
            num2 = "";
        }
        operator = opButton.textContent.trim();
        justCalculated = false;
    })
})

const equalTo = document.querySelector(".equal");
equalTo.addEventListener("click", (event) => {
    if(num1 !== "" && num2 !== "" && operator !== "") {
        display.value = operate(operator, Number(num1), Number(num2));
    justCalculated = true;
    }
})

const clearBtn = document.querySelector(".clear");
clearBtn.addEventListener("click", (event) => {
    num1 = "";
    num2 = "";
    operator = "";
    justCalculated = false;
    display.value = "";
})

