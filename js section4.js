// Q23.

// Function Declaration : Declared using function keyword, Hoisted completely , Can be called before declaration 
// Function Expression: Function stored in a variable,Only the variable is hoisted,Cannot be called before initialization
// example:
// Function Declaration:
// function name() {
//     console.log("Hello");
// }
// Function Expression:
// const x = function () {
//     console.log("Hello");
// };

// Q24.

// Function Expression:
// const square = function (n) {
//     return n * n;
// };

//  Arrow Function:
// const square = (n) => {
//     return n * n;
// };

//Q25.

//A default parameter gives a parameter a default value if no argument is passed.

// example:
// function x(name = "nnvn") {  
//     console.log("Hello, " + name);
// }

// greet();
// greet("Saswat");

// Output:
// Hello, Guest
// Hello, Saswat

// Q26.

// function sayHi() {
//   alert( "Hello" );
// }
// alert( sayHi ); // shows the function code(fuction as a value)