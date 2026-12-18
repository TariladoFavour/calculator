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
    if(num2 === 0) {
        return "Error!"
    } else {
    return num1 / num2;
    }
 }
 let justCalculated = false;
 let num1 = "";
 let operator = "";
 let num2 = "";

 function operate(operator, num1, num2) {
    let result;
    if(operator === "+") {
        result = addNum(num1, num2);
    } else if (operator === "-") {
         result = subtractNum(num1, num2)
    } else if(operator === "*") {
          result = multiplyNum(num1, num2);
    } else if(operator === "/") {
        result = divideNum(num1, num2)
    }

    if(typeof result === "string"){ 
        return result;
    } else {
        return Math.round(result * 10000)/ 10000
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
        if(num1 === "") return;
        if(num1 !== "" && operator !== "" && num2 !== "") {
            const result = operate(operator, Number(num1), Number(num2));
            display.value = result;
            if(typeof result === "string") {
                 num1 = "";
                num2 = "";
                operator = "";
                justCalculated = false;
                return;
            }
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
        const result = operate(operator, Number(num1), Number(num2));
        display.value = result;
        if(typeof result === "string"){
        num1 = "";
        num2 = "";
        operator = "";
    justCalculated = true;
        }else {
             num1 = result;
        num2 = "";
        operator = "";
    justCalculated = true;
        }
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

const decimalBtn = document.querySelector(".decimal")
decimalBtn.addEventListener("click", (event) => {
    if(justCalculated === true) {
    num1 = "";
    num2 = "";
    operator = "";
    justCalculated = false;
 }
 if(operator === ""){
    if(num1.includes(".")) return;
    num1 = num1 + ".";
    display.value = num1
 } else {
    if(num2.includes(".")) return;
    num2 = num2 + "."
    display.value = num2
 }
})

const backspaceBtn = document.querySelector(".backspace")
backspaceBtn.addEventListener("click", (event) => {
    if(justCalculated === true) return;
    if(operator === ""){
    num1 = num1.slice(0, -1);
    display.value = num1
 } else if(num2 !== ""){
    num2 = num2.slice(0, -1)
    display.value = num2
 }
})

document.addEventListener("keydown", (event) => {
    if(event.key === "."){
        decimalBtn.click();
    } else if(event.key === "Backspace") {
        backspaceBtn.click();
    } else if(event.key === "Escape"){
        clearBtn.click();
    } else if(event.key === "=" || event.key === "Enter"){
        event.preventDefault();
        equalTo.click();
    }
    buttons.forEach((button) => {
    if (button.textContent.trim() === event.key) {
        button.click();
    }
    })
    
    operators.forEach((opButton) => {
        if(opButton.textContent.trim() === event.key){
            opButton.click();
        }
    })
})
