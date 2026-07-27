/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');
const calculator = document.querySelector('#calculator');
const display = document.querySelector('.display')


/*-------------------------------- Variables --------------------------------*/
let addResult = 0;
let subResult = 0;
let multiplyResult = 0;
let divideResult = 0;
let val1;
let val2;
let op;


/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/
buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    console.log(event.target.innerText);
    // Future logic to capture the button's value would go here...
    val1 = parseInt(event.target.innerText);
    console.log(typeof val1, ' ', val1);

  });
});
calculator.addEventListener('click', (event) => {
  // This log is for testing purposes to verify we're getting the correct value
  // You have to click a button to see this log
  console.log(event.target.innerText);

  // Example
  if (event.target.classList.contains('number')) {
    // Do something with a number
  }

  // Example
  if (event.target.innerText === '*') {
    // Do something with this operator
  }
});

/*-------------------------------- Functions --------------------------------*/
const handleDisplay = () => {
    display.textContent = `${button}`;
}