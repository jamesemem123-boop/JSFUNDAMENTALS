var name = "Name is kim" // old way of declaring variables
const age = 639; // this is from es6 and once declared the value does not change
let location3 = "Mars"; // this is from es6 and once declared the value can change

// data types
// string
var strinData = "defefe";

//number
var numberData = 232424.987;

//boolean
var boolData = false;

//object
var person = {
    name: "known dwmd",
    getAge: function () {
        return 65;
    }
}

var arrayData = [1, 2, 3, 4, 5, 6]
var undefinedData = null;



// OPERATORS!


// number operators
let variables1 = 78;
let variables2 = 56;

// addition
const total = variables1 + variables2;
document.writeln(total, "<br>");


// substruction
const substruction = variables1 - variables2;
document.writeln(substruction, "<br>");

// multiplicattion
const multiplicattion = variables1 * variables2;
document.writeln(multiplicattion, "<br>",);

//division
const division = variables1 / variables2;
document.writeln(division, "<br>");

// modulos
const modulus = variables1 % variables2;
document.writeln(modulus, "<br>");



variables1 += variables2;
document.writeln(variables1, "<br>");

variables1 -= variables2;
document.writeln(variables1, "<br>");

variables2 *= variables1;
document.writeln(variables2, "<br>");

variables2 /= variables1;
document.writeln(variables2, "<br>");

variables1 %= 2;
document.writeln(variables1, "<br>");


variables1++;
variables1--;
++variables1;
--variables1;
document.writeln(variables1++, "<br>", variables1--, "<br>", ++variables1, "<br>", --variables1, "<br>",)



//class work
// calculate the average of 3 numbers

let num1 = 6;
let num2 = 10;
let num3 = 7;
let num4 = (num1 + num2 + num3) / 3;
document.writeln(num4, "<br>")


//LOOPS

// // for loop
let sum = 0; // summation from 1 to 10
for (let i = 0; i < 11; i++) {
    sum += i;
}
document.writeln(sum, "<br>");
// foreach
["arrayData", "David", "Christopher", "Emmanuel"].forEach(function (data) {
    document.writeln(data, "<br>");
});

// arrayData.forEach(function(Bdata) {
//     document.writeln(Bdata);
// })

["arrayData", "David", "Christopher", "Emmanuel"].forEach((data) => {
    document.writeln(data, "<br>");
});

// while loop
let i = 0;
sum = 0;
while (i < 11) {
    sum += i;
    i++;
}
document.writeln(sum, "<br>");

// do while loop
do {
    sum += i;
    i++;
} while (sum < 11);
document.writeln(" do while", " = ", i, "<br>");


//Conditions

// && (and)
// || (or)
// ! (Not)
// == (equal to)
// === (similar type and equal to)
// != (not equal to)
// !== (not similar type and not equal to)
// > (greater than)
// < (less than)
// >= (greater than or equal to)
// <= (less than or equal to)

document.writeln(4 === 4, "<br>");

const age2 = 45;
const isMarried = false;
if (age < 30) {
    // do this
    document.writeln("is still a bit more to go");

} else if (isMarried) {
    document.writeln("you don born");

} else {
    // do this
    document.writeln("Go and marry", "<br>");
}


// SWITCH

const country = "USA"

switch (country) {
    case "NG":
        document.writeln("+234");
        break;

    case "USA":
        document.writeln("+1");
        break;

    case "AUS":
        document.writeln("+61");
        break;

    case "UK":
        document.writeln("+44");
        break;

    default:
        document.writeln("No such option");
        break;
}



//FUNCTIONS

const data = 9;
const squareRoot = Math.sqrt(data);
document.writeln("<br>", squareRoot);


// document.writeln(math.random() * 10);


const numb3 = [2, 5];
function nameOffFunction(nums) {
    return nums[0] + nums[1];
}
const sum1 = nameOffFunction(numb3);
document.writeln("<br>",sum1);

const summation2 = function(sum2, sum4) {
    return sum2 + sum4;
}
document.writeln(summation2("<br>", 2, 7));


const summation3 = (sum2, sum4) => {
    return sum2 + sum4;
}

// function multiplyOf(y, n){
//     return y * n;   
// }
// document.writeln ("<br>",multiplyOf( 10, 5)); 