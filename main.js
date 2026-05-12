//(Boolean and boolean expressions)

// A boolean is a data type that can have one of two values: true or false.
// Boolean values are often used in conditional statements and logical operations to control the flow of a program.
// Boolean operators are used to perform logical operations on boolean values. The most common boolean operators are:
let value1 =true;
let value2 =false;

console.log(value1);
console.log(value2);

console.log(value1);
console.log(value2);

//comparison and logical operators

//> Greater than
//< Less than
//>= Greater than or equal to
//<= Less than or equal to
//== Equal to
//!= Not equal to    
//=== Strict equal to
//!== Strict not equal to

//(equal to opertors)

console.log(5 > 3); // true
console.log(5 < 3); // false
console.log(5 >= 5); // true
console.log(5 <= 4); // false

// strict equal to opeator (===) checks for both value and type equality
// boolean expressions can also be combined using logical operators to create more complex conditions. 
// The most common logical operators are:
console.log(5 == '5'); // true (loose equality, type coercion)
console.log(5 === '5'); // false (strict equality, no type coercion)
console.log(5 != '5'); // false (loose inequality, type coercion)
console.log(5 !== '5'); // true (strict inequality, no type coercion)

const number1 = 5;
const number2 = 9;

const result = number1 > number2;

console.log(result); // Output: false

//logical operators are used to combine multiple boolean expressions and evaluate them as a single expression.
//three logical operators are:

//&& And operator (true if both operands are true)
//|| Or operator (true if at least one operand is true)
//! Not operator (true if operand is false)

const age = 18;
const height = 5.5;

let result1 = age >= 18 && height >= 5.0; // true && true => true

console.log(result1); // Output: true

//basic type conversion

//Type conversion is the process of converting a value from one data type to another.
//  In JavaScript, there are several ways to perform type conversion:

const x = '8';
const y = 4;
const result = x + y;

console.log(result);
console.log(typeof result); // Output: string

//In this example, the string '8' is concatenated with the number 4, resulting in the string '84'. The typeof operator confirms that the result is a string.
const result1 = '5' - '2';
const result2 = '5' - 2;
const result3 = '5' * 2;
const result4 = '5' / 2;

console.log(result1); // Output: 3
console.log(result2); // Output: 3
console.log(result3); // Output: 10
console.log(result4); // Output: 2.5

//numeric strings operate as numbers in arithmetic operations, while the + operator concatenates them as strings. 
// The typeof operator confirms that the results are numbers.

console.log(typeof result1); // Output: number
console.log(typeof result2); // Output: number
console.log(typeof result3); // Output: number
console.log(typeof result4); // Output: number

const result = '4' - 'hello'
console.log(result); // Output: NaN
// In this example, the string 'hello' cannot be converted to a number, resulting in NaN (Not a Number). The typeof operator confirms that the result is a number, even though it represents an invalid numeric value.
//number values can be converted to strings using the String() function or by concatenating them with an empty string ('').

const result1 = '4' - true;
console.log(result1); // Output: 3
// In this example, the boolean value true is converted to the number 1, resulting in 4 - 1 = 3. The typeof operator confirms that the result is a number.

const result2 = '4' + true;
console.log(result2); // Output: '4true'
// In this example, the + operator concatenates the string '4' with the string representation of true, resulting in '4true'. The typeof operator confirms that the result is a string.

const result3 = 4 + false;
console.log(result3); // Output: 4
// In this example, the boolean value false is converted to the number 0, resulting in 4 + 0 = 4. The typeof operator confirms that the result is a number.

// javascript explicit conversion can be performed using built-in functions such as Number(), String(), and Boolean().
// Explicit Numeric conversion can be done using the Number() function, which attempts to convert a value to a number. If the conversion is successful, it returns the numeric value; otherwise, it returns NaN.
const result = Number('324');

console.log(typeof result); // Output: number

//Convert to string Explicitly
// Explicit String conversion can be done using the String() function, which converts a value to a string representation. It can also be achieved by concatenating the value with an empty string ('').
const result = String(257);
console.log(result); // Output: '257'
console.log(typeof result); // Output: string

const result = String(true);
console.log(result); // Output: 'true'
console.log(typeof result); // Output: string

const result = String(false);
console.log(result); // Output: 'false'
console.log(typeof result); // Output: string

//boolean string methods
// Explicit Boolean conversion can be done using the Boolean() function, which converts a value to a boolean. The following values are considered falsy and will convert to false: false, 0, -0, 0n (BigInt zero), '', null, undefined, and NaN. All other values are considered truthy and will convert to true.
const result = (257).toString(); // Output: '257'
console.log(typeof result); // Output: string

//what is the output of the following code?
console.log('5'-3); // Output: 2

//swift statements
// A statement is a line of code that performs a specific action. In JavaScript, statements are executed sequentially, and they can be used to control the flow of a program. Some common types of statements include:
// Variable declaration statements (e.g., let, const, var)
switch(variable) {
    case value1:
        //body of case 1
        // code to be executed if variable === value1
        break;
    case value2:
        //body of case 2
        // code to be executed if variable === value2
        break;
    default:
        //body of case N
        // code to be executed if variable does not match any case

        default:
        // body of default case
        // code to be executed if variable does not match any case
}
// Expression statements (e.g., x = 5;)
// Control flow statements (e.g., if, else, for, while)
// Function declaration statements (e.g., function myFunction() {})

const number = parseInt(prompt("Enter a number between 1 and 7:"));

switch(number) {
    case 1:
        console.log("sunday"); //output: sunday
        break;
    case 2:
        console.log("monday"); //output: monday
        break;
    case 3:
        console.log("tuesday"); //output: tuesday
        break;
    case 4:
        console.log("wednesday"); //output: wednesday
        break;
    case 5:
        console.log("thursday"); //output: thursday
        break;
    case 6:
        console.log("friday"); //output: friday
        break;
    case 7:
        console.log("saturday"); //output: saturday
        break;
    default:
        console.log("Invalid input. Please enter a number between 1 and 7.");
}

const day = prompt('Enter the day:');

switch (day) {
    case 'monday':
    case 'tuesday':
    case 'wednesday':
    case 'thursday':
    case 'friday':
        console.log("weekday"); //output: weekday
        break;
    case 'saturday':
    case 'sunday':
        console.log("weekend"); //output: weekend
        break;
    default:
        console.log("Invalid day");       
} 

//simple calculator using switch statement
// take the operator input
const operator = prompt('Enter operator (either +, -, * or /)');

// take the operand input
const number1 = parseFloat(prompt('Enter first number: '));
const number2 = parseFloat(prompt('Enter second number: '));

let result;
switch(operator) {
    case '+':
        result = number1 + number2;
        break;
    case '-':
        result = number1 - number2;
        break;
    case '*':
        result = number1 * number2;
        break;
    case '/':
        result = number1 / number2;
        break;
        
        default:
            console.log('Invalid operator');
}

console.log('${number1} ${operator} ${number2} = ${result}');

//while loop
while (1-5) {
     console.log("learning while loop");
     console.log("javascript is fun"); 
}