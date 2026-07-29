// Q1. var : variable can be redeclared and updated. var is a global scope variable
//     let : variable cannot be redeclared but can be updated. let is a block scope variable.
//     const : variable cannot be declared and cannot be updated. const is also a block scope variable.
    // using var instead of let
    // var message ="hello";
    // for (var i=0; i<3; i++){
    //     message ="hii";
    // }
    // console.log(message);
    // console.log(i);
    // output :hii 
    //         3
    // let message ="hello";
    // for (let i=0; i<3; i++){
    //     message ="hii";
    // }
    // console.log(message);
    // console.log(i);
    // output :hii 
    //         error:i is not defined


//  Q2.   
//  let x;
// console.log(typeof x);
// console.log(x + 5);
// output :undefined 
//         NaN
// because here the x is defined but not initialized so the typeof x is undefined.
// and we are trying to add undefined and a number so the x + 5 is showing Not a Number.
// Q3.


 /*console.log(1 + '2');
console.log('5' - 2);
console.log('5' + 2 + 3);
console.log(3 + 2 + '5');
output : 12
         3
         523
         55*/


/*Q4.


console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN == NaN);
output : true
         false
         true
         false
         false
I'm Surprising of  : " Nan == NaN ".In javascript  NaN is never equal to anything, including itself.
             it is a standard i.e IEEE 754 floating-point arithmatic*/

// Q5.


/*console.log(Number(""));          
console.log(String(""));          
console.log(Boolean("")); 
output : 0
         
         false        

console.log(Number("0"));         
console.log(String("0"));         
console.log(Boolean("0"));        
output : 0
         0
         true

console.log(Number(0));           
console.log(String(0));           
console.log(Boolean(0));          
output : 0
         0
         false

console.log(Number(null));      
console.log(String(null));       
console.log(Boolean(null));       
output : 0
         null
         false

console.log(Number(undefined));  
console.log(String(undefined));  
console.log(Boolean(undefined)); 
output : NaN
         undefined
         false

console.log(Number([]));    
console.log(String([]));   
console.log(Boolean([]));        
output : 0
         
         true

console.log(Number([5]));       
console.log(String([5]));         
console.log(Boolean([5]));       
output : 5
         5
         true */


         
// Q6.  



/*console.log(typeof null);
output : object

-> This is not correct behavior. 
-> It is a known bug in JavaScript that has existed since the language was first created.
-> The bug was never fixed because changing it would break a lot of existing JavaScript code.*/


// Q7.




/*let age = Number(prompt("Enter your age:"));

if (age >= 18) {
    alert("You are eligible to vote.");
} else {
    alert("You are not eligible to vote.");
}   
output : Enter your age: 20
        You are eligible to vote.*/
