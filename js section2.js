// Q8.

/*
== : 
     -> Double Equalto is called the Loose Equality Operator.
     ->It compares only the values. 
     ->If the data types are different, JavaScript converts one data type into the other before comparing.
=== :
      ->Tripple Equalsto is called the Strict Equality Operator.
      ->It compares both the value and the data type. 
      ->It does not convert the data types before comparing.
 
Example :

        console.log(5 == "5");   
        console.log(5 === "5");

        output : true
                 false 
                 */


// Q9.


/*console.log(2 + 2 * 2);
console.log((2 + 2) * 2);
console.log(10 % 3);
console.log(2 * 3 * 2);

output : 6
         8
         1
         512
         */


// Q10.


/*let a = 5;
let b = a++ + ++a;
console.log(b);

output : 12

OPERATOR PRECEDENCE : Operator precedence means which operator JavaScript evaluates first when there are multiple operators in an expression.
                      In this example, both a++ and ++a are increment operators. JavaScript evaluates the expression from left to right.

                    ->a++ (post-increment) :  Use the value first, then increment.
                    ->++a (pre-increment) : Increment first, then use the value.

Example : Post Increement
         let a = 5;
         console.log(a++); 
         console.log(a);
    output : 5
             6
Example : Pre Increement
         let a = 5;
         console.log(++a);
         console.log(a);  
    output : 6
             6 
             */ 



// Q11.


/*Prefix (++i): In prefix increment it increases the value first then use it.
Example:
    let i = 5;
    console.log(++i);
    console.log(i);

    Output: 6
            6
            */


// Q12.


/*console.log('2' > '12');
console.log(2 > 12);

Output: true
        false
This is because When JavaScript compares two strings, it compares them alphabetically, not as numbers.
It compares character by character.So the first ones output is true.
But in the second one both values are numbers.So JavaScript performs a normal numeric comparison.*/


// Q13.


/*let a = 10;
let b = 20;

let max = (a > b) ? a : b;

console.log("Maximum number is:", max);
Output:Maximum number is: 20
*/


// Q14.



/*Short Ciruit Evaluation : Short-circuit evaluation means JavaScript stops evaluating
                          an expression as soon as the final result is known.
                          
                          console.log(0 || "hello");
                          console.log(1 && "world");
                          console.log(null ?? "default");

                          output : hello
                                   world 
                                   default */