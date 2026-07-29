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
 /*Q27.
console.log(hoisted());

function hoisted() {
    return "I am hoisted";
}

console.log(notHoisted());

var notHoisted = function () {
    return "I am not";
};
Output: I am hoisted
        TypeError: notHoisted is not a function
hoisted() works because function declarations are fully hoisted.
notHoisted() fails because only the variable declaration (var notHoisted) is hoisted and initialized to undefined. The function assignment happens later, so calling notHoisted() before the assignment results in a TypeError.
*/
/*Q29.
The main difference is how they handle the this keyword.
Regular Function: Has its own this. The value of this depends on how the function is called.
Arrow Function: Does not have its own this. It uses (inherits) the this value from…
[6:43 pm, 29/07/2026] Soumya SIT: /*Q30.
function isEven(num) {
    return num % 2 === 0;
}

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

for (let i = 0; i < numbers.length; i++) {
    if (isEven(numbers[i])) {
        console.log(numbers[i]);
    }
}
*/