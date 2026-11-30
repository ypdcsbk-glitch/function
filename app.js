// function num(number1 , number2) {


// return number1 + number2
// }


// let result = num(50, 60);
// console.log(result);



// function subtract(num1 , num2) {


// return num1 - num2
// }


// let result = subtract(90, 70);
// console.log(result);


// function multiply(num1 , num2) {


// return num1 * num2
// }


// let result = multiply(10, 30);
// console.log(result);


// function divide(num1 , num2) {


// return num1 / num2
// }


// let result = divide(40, 2);
// console.log(result);


// function remainder(num1 , num2); {


// return num1 % num2
// }


// let result = remainder(55, 2);
// console.log(result);


// function positive(num) {
    
//    if(num > 0) {
//     return "positive";
//    }
// else {
//     return "not positive";
// }
// }
// let result = positive (-2);
// console.log(result);



// function negative(num) {
    
//    if(num < 0) {
//     return "negative";
//    }
// else {
//     return "not negative";
// }
// }
// let result = negative (10);
// console.log(result);


// function even(num) {
    
//    if(num % 2 === 0) {
//     return "even";
//    }
// else {
//     return "odd";
// }
// }
// let result = even (3);
// console.log(result);


// function equal(num1 , num2) {
//     if (num1 === num2 ) {
//         return "Equal"
//     }else {
//         return "Not equal"
//     }
// }
// let result = equal(4, 4);
// console.log(result);



// function compare(num1 , num2) {
//     if (num1 > num2 ) {
//         return "Greater"
//     }else {
//         return "Smaller"
//     }
// }
// let result = compare(4, 5);
// console.log(result);


// function name(firstname , lastname) {

//     return firstname + " " + lastname ;
// }
// let completename = name("Hameeeda " , "Haideri");
// console.log(completename);


// function number (num) {
// if (num >=40) {
//     return "Pass"
// }else {
//     return "Fail"
// }
// }
// let result = number(30);
// console.log(result);


// function isteenager(age) {
//     if(age >13 && age <19) {
//         return "Teenager"
//     }else {
//         return "Not teenager"
//     }
// }
// let result = isteenager(14);
// console.log(result);


// function greetuser(name) {

//     return "Hello " + name;
// }
// let result = greetuser("Adeemah");
// console.log(result);


// function vote(age) {
//     if (age >= 18) {
//         return "Eligible"
//     }else {
//         return "Not eligible"
//     }
// }
// let result = vote(19);
// console.log(result);


// function absolute(num) {
//     if (num < 0) {
//         return num * -1;
//     }else {
//         return num;
//     }
// }
// let result = absolute(15);
// console.log(result);


// function temperature(temp) {
//     if (temp > 30) {
//         return "Hot"
//     }else if (temp < 10) {
//         return "Cold"
//     }else {
//         return "Normal"
//     }
// }
// let result = temperature(40);
// console.log(result)


// function type(side1 , side2 , side3) {
//     if(side1 === side2 && side2 === side3) {
//         return "Equilateral"
//     }else if(side1 === side2 || side2 === side3 || side1 === side3) {
//         return "Isosceles"
//     }else {
//         return "Scalene"
//     }
// }
// let result = type(5 , 4 ,3);
// console.log(result);


// function both(price , discount) {
    
//     let discountedamount = (price * discount) / 100;
//     let finalprice = price - discountedamount ;
//     return finalprice;
// }
// let result = both(300 , 10);
// console.log(result);


// function pass(password) {
//     if(password.length >= 8) {
//         return "Valid Password"
//     }else {
//         return "Too short"
//     }
// }
// let result = pass("hameedahaideri");
// console.log(result);






// DOM Manipulation Assignment:

const h1 = document.querySelector("#message");
h1.innerHTML = "Welcome!"


const p = document.querySelector ("#container");

function changeColor() {
p.style.backgroundColor = "lightblue";
p.style.color = "white";
}

const h2 = document.querySelector("#mainTitle");
h2.style.color = "red"

