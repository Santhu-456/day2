// Hoisting demo
hoistedFunction();
function hoistedFunction() {
    console.log("[Hoisting Demo] Function executed before declaration");
}

// DOM elements
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const operation = document.getElementById('operation');
const resultBox = document.getElementById('resultBox');

// Event listeners
document.getElementById('calculateBtn').addEventListener('click', () => {
    const n1 = Number(num1.value);
    const n2 = Number(num2.value);
    let result;

    // Operators & conditionals
    switch (operation.value) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '/': result = n2 !== 0 ? n1 / n2 : "Error: Division by zero"; break;
        default: result = "Invalid Operation";
    }

    console.log(`[Operation] ${n1} ${operation.value} ${n2} = ${result}`);
    
    // DOM update
    resultBox.textContent = result;
    resultBox.classList.add('animate-result');

    setTimeout(() => resultBox.classList.remove('animate-result'), 1000);

    // BOM example
    if (confirm("Do you want to clear after showing result?")) {
        setTimeout(() => {
            resultBox.textContent = "";
        }, 2000);
    }

    // Currying example
  const greet = name => message => console.log(`[Currying Demo] ${message} ${name}!`);
   greet("John")("Hello");
});

document.getElementById('clearBtn').addEventListener('click', () => {
    num1.value = "";
    num2.value = "";
    resultBox.textContent = "";
});

