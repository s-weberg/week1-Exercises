//GENERICS
//EXERCISE 1



const wrapInArray = <T>(input: T): T[] => {
    return [input];
};

console.log(wrapInArray("dog"));



//EXERCISE 2


const firstItem = <T>(array: T[]): T | undefined => {
    return array[0]
    //return array.findIndex((item) => item === value);
};

console.log(firstItem([1, 2, 3]));


//EXERCISE 3

function swap <T> (a: T, b: T): [T, T] {
    return [b, a];
}

console.log(swap("hello", "world"));
