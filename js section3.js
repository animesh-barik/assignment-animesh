/ Q15.

// for (let i = 2; i <= 20; i += 2) {
//     console.log(i);
// }

// Output:
// 2
// 4
// 6
// 8
// 10
// 12
// 14
// 16
// 18
// 20

// Q16.
// let i = 0;

// while (i < 5) {
//     console.log(i * i);
//     i++;
// }

// Output:
// 0
// 1
// 4
// 9
// 16

// Q17.
// break:
// Stops the loop completely.

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) break;
//     console.log(i);
// }

// Output:
// 1
// 2

// continue:
// Skips the current iteration and continues with the next one.

// for (let i = 1; i <= 5; i++) {
//     if (i === 3) continue;
//     console.log(i);
// }

// Output:
// 1
// 2
// 4
// 5

// Q18.

// for (let i = 0; i < 3; i++) {
//     for (let j = 0; j < 3; j++) {
//         if (j === 1) continue outer;
//         console.log(i, j);
//     }
// }

// Output:
// 0 0
// 1 0
// 2 0

// Q19.

// let day = Number(prompt("Enter day number (1-7)"));

// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid day");
// }

// Q20.

// let day = 1;
// switch (day) {
//     case 1:
//         console.log("Monday");
//     case 2:
//         console.log("Tuesday");
//     case 3:
//         console.log("Wednesday");
//         break;
// }

// Output:
// Monday
// Tuesday
// Wednesday

// Explanation: Since there is no break after case 1, JavaScript continues executing case 2 and case 3 .

// Q21.


// do {
//      let num = Number(prompt("Enter a number greater than 100"));
// } while (num <= 100);

// console.log("You entered:", num);