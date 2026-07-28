/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let val1 = null;
let val2 = null;
let ops = null;
//let result;

/*------------------------ Cached Element References ------------------------*/
let buttons = document.querySelectorAll('.button');
let numsButtons = document.querySelectorAll('.button.number');
let opsButtons = document.querySelectorAll('.button.operator');
let equalButton = document.querySelector('.button.equals');
let display = document.querySelector('.display');


/*-------------------------------- Functions --------------------------------*/
const add = () => {
    return val1 + val2;
}
const sub = () => {
    return val1 - val2;
}
const multiply = () => {
    return val1 * val2;
}
const divide = () => {
    return val1 / val2;
}
// const clear = () => {
//     val1 = 0;
// }


//Calc function
const calc = () => {
    let result;
        switch(op){
            case '+':
                result = add();
                break;
            case '-':
                result = sub();
                break;
            case '/':
                result = divide();
                break;
            case '*':
                result = multiply();
                break;
            default:
                display.innerText = 0;
    }
    // if(opsButtons.innerText === '*'){
    //     result = multiply();
    // }
    // if(opsButtons.innerText === '/'){
    //     result = divide();
    // }
    // if(opsButtons.innerText === '+'){
    //     result = add();
    // }
    // if(opsButtons.innerText === '-'){
    //     result = sub();
    // }
    display.innerText = result;
}

//Handle Operator buttons Click
const opClick = (event) => {
    val1 = parseInt(display.innerText);
    op = event.target.innerText;
    display.innerText = 0;
}

//Handle Equal button Click
const equalClick = () => {
    val2 = parseInt(display.innerText);
    calc();
    console.log(val2);
}

//Handle clear button Click, Reset the values of val1, val2, result, and op
const clear = () => {
    display.innerText = 0;
    val1 = null;
    val2 = null;
    op = null;
}


/*----------------------------- Event Listeners -----------------------------*/


equalButton.addEventListener('click', equalClick);

//Event Listener for the numbers buttons
numsButtons.forEach((num) => {
    num.addEventListener('click', (event) => {
        display.innerText = Number(num.innerText);
    }
    )
})

//Event Listener for the operators buttons
opsButtons.forEach((op) => {
    op.addEventListener('click', opClick)
})

//Event Listener for the clear button
if(opsButtons.innerText === 'c'){
    opsButtons.addEventListener('click', clear);
}




// buttons.forEach((button) => {
//     button.addEventListener('click', (event) => {
//         // This log is for testing purposes to verify we're getting the correct value
//         console.log(event.target.innerText);
//         // Future logic to capture the button's value would go here...
//         val1 = parseInt(event.target.innerText);
//         display.innerHTML = val1;

//     });
// });
// calculator.addEventListener('click', (event) => {
//     // This log is for testing purposes to verify we're getting the correct value
//     // You have to click a button to see this log
//     console.log(event.target.innerText);

//     // Example
//     if (event.target.classList.contains('number')) {
//         // Do something with a number
//     }

//     // Example
//     if (event.target.innerText === '*') {
//         // Do something with this operator
//     }
// });