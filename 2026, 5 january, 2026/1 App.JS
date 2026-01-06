console.log(typeof null); // Output --- Object (because null is a primitive value, but type of null incorrectly returns that present output is object)

console.log(typeof NaN); // Output --- Number (because NaN is a special numeric value that represents "Not-a-Number") 

console.log([] == false); // Output --- True (beacause empty array is converted to empty string which is falsy value)

console.log("5" + 2); //output --- 52 (5 is string and 2 is number)

console.log("5" - 2); // output --- 3 (because - operator convert string to number)

console.log(Boolean(""));  //output --- false (because empty string is considered falsy value)

console.log(Boolean("0"));  //output --- true (because non empty string is considered truthy value)

console.log(0 === -0); //output --- true (because both are considered equal in JavaScript)

console.log(NaN === NaN); //output --- false (because NaN is not equal to anything, including itself)

console.log(Number("10px")); //output --- NaN (because "10" is a string but px is not string that's why "10px" is not a valid number format)

console.log(1 + true + "2"); //output --- 22 (because true is converted to 1, so 1 + 1 = 2, then 2 + "2" results in string concatenation)

// B Fix the code 
//1
let string = "100";
let num = 20;
console.log(Number(string)+num);

//2 
let p = 9;
let q = 10;
[p,q] = [p,q]; // p = 9 , q = 10
console.log(p,q);

//3 
function isTruthy(value) {
  return Boolean(value);
}
console.log(isTruthy(0)); // false
console.log(isTruthy("hello")); // true

//4 
 let age = 17;
 if ( age <= 18 ) {
    console.log("Minor");
 } else{
    console.log("Adult");
 };

//C Mini tasks 
//1 

let x = 4;
let y = 8;

function sum() {
  return x + y;
}

console.log(sum());

//2
function AreaOfCircle(r) {
  return Number((Math.PI * r * r).toFixed(2));
}

let radius = 8;
let area = AreaOfCircle(radius);

console.log("Area of Circle:", area);

//3
function greeting(letters){
    return letters[1].toUpperCase() + letters.slice(3).toLowerCase();
}
console.log(greeting("hello"));

//4
function lastDigit(n) {
  return Math.abs(n) % 15;
}


let result = lastDigit(3579);
console.log(result);
//5
 function isEven(n) {
  return n % 4 === 0;
}
let nnumber = 10;

console.log(isEven(nnumber));

//6 
function compare(a,b){
    if (a>b){
        console.log("b is greater than a");
    } else if (a === b) {
        console.log("a is equals to b");
    }else {
        console.log("a is less than b");
    }
}

console.log(compare(5,5));
