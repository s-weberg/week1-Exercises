// UNION TYPES - 
// EXERCISE 1

type IDType = number | string;

const id = (idCode: IDType) => {
    console.log("Your ID is: " + idCode);
};

id(123);

id("Anna");


// EXERCISE 2

type Fruit = "apple" | "orange" | "banana";

const eatFruit = (eat: Fruit) => {
    console.log("You ate an " + eat);
};

eatFruit("apple");
eatFruit("orange");

//EXERCISE 3

type Result = "true" | "false";

const printResult = (result: Result) => {
    if (result === "true") {
        console.log("True");
    } else if (result === "false") {
        console.log("False");
    }
};

printResult("false");


