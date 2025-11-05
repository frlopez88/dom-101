function tempConverter() {
    let temperature = document.getElementById("temp");

    let tempNumber = parseFloat(temperature.value);

    let result = (tempNumber * 9 / 5) + 32;

    let out = document.getElementById("output");

    out.textContent = `The conversion is ${result} Fahrenheit.`;

}

function fahrenheitConversion() {

    let temperature = document.getElementById("temp");

    let tempNumber = parseFloat(temperature.value);

    let result = ((tempNumber - 32) * 5) / 9;

    let out = document.getElementById("output");

    out.textContent = `The conversion is ${result} Fahrenheit.`;

}



function miniToDoList() {

    let taskRef = document.getElementById("task");
    let taskValue = taskRef.value;

    let listRef = document.getElementById("todo-list");
    let infoList = listRef.innerHTML + `<li>${taskValue}</li>`;
    listRef.innerHTML = infoList;

    taskRef.value = ""

}

function increment() {

    let pCounterResult = document.getElementById("counterResult");
    let value = parseInt(pCounterResult.textContent);
    value = value + 1;
    pCounterResult.textContent = value;
}

function decrement() {

    let pCounterResult = document.getElementById("counterResult");
    let value = parseInt(pCounterResult.textContent);
    value = value - 1;
    pCounterResult.textContent = value;
}

function sum(){

    let num1Ref = document.getElementById("num1");
    let num2Ref = document.getElementById("num2");

    let value1 = parseFloat(num1Ref.value);
    let value2 = parseFloat(num2Ref.value);

    let result = value1 + value2;

    let calcResultRef =  document.getElementById("calculatorResult");

    calcResultRef.textContent= `The addition of both number is ${result}`;

}

function sub(){

    let num1Ref = document.getElementById("num1");
    let num2Ref = document.getElementById("num2");

    let value1 = parseFloat(num1Ref.value);
    let value2 = parseFloat(num2Ref.value);

    let result = value1 - value2;

    let calcResultRef =  document.getElementById("calculatorResult");
    
    calcResultRef.textContent= `The substruction of both number is ${result}`;

}

function mul(){

    let num1Ref = document.getElementById("num1");
    let num2Ref = document.getElementById("num2");

    let value1 = parseFloat(num1Ref.value);
    let value2 = parseFloat(num2Ref.value);

    let result = value1 * value2;

    let calcResultRef =  document.getElementById("calculatorResult");
    
    calcResultRef.textContent= `The multiplication of both number is ${result}`;

}