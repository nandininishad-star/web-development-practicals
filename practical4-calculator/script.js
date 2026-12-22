function calculate(op) {
    var a = Number(document.getElementById("num1").value);
    var b = Number(document.getElementById("num2").value);
    var answer;

    if (op === "+") answer = a + b;
    else if (op === "-") answer = a - b;
    else if (op === "*") answer = a * b;
    else if (b === 0) answer = "Cannot divide by zero";
    else answer = a / b;

    document.getElementById("result").textContent = "Result: " + answer;
}