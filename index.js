// This is my first javascript code
console.log('Helo world')

let name = 'Emma'
console.log(name)

//rules
// cannot be a reserved keyword
// should be meaningful
// cannot start with a number (1name)
// cannot contain a space or hyphen (-)
// are case-sensitive

//constants
// the value of a variable can change but the value of a constant cannot change
// we cannot reasign a variable

let interestrate = 0.3;
interestrate = 1;
console.log(interestrate);

//primitives/value types
//string, number, boolean, undefined, null

//Examples of primitive value types
let naame = 'Emma'; //string literal
let age = 30; //number literal
let isapproved = false; //boolean literal
let firstname = undefined;
let selectedcolor = null

//languages types
//static and dynamic

//static languages, when we declare a vairiable the type of that variable is set and it cannot be changed in the future in a dynamice language like,
//javascript, the type of variable can change at runtime lets see this in code.
//(statically-typed)
var srings= 'Jumbo';
//or string name

//Reverence types
//object, array, function

//what is object, object in javascript and other programming languages is like an object in real life
let person = {
    name: 'mosh',
    age: 30
};
//dot notation
person.name = 'john';

//bracket notation
let selection = 'name'
person['name'] = 'mary';

console.log(person);

//Arrays
// Array is an object in javascript
//An array is a data structure that we use to represent a list of items
// we use an array to store the list of selected intems 
let selectedcolors = ['red', 'blue'];
selectedcolors[2] = 1;
console.log(selectedcolors.length);

//Functions
//functions are one of the fundamental building blocks in javascript.
// A function is bassically a set of statements that performs a task or calculates a value
function greet(name) {
    console.log('hello' + name);
};

greet('John');
greet('mary');

 // we refer to this as an arguement,
// the greet function a name is a parameter of the greet function
// parameter and argument
//difference between a parameter and argument
//parameter is what we have at the time of declaration
//aguement is the actual value with supply for that parameter
