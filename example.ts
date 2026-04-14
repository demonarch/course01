// - variables
//  - name
//  - type
//  - value

let firstName: string = "Alice";
let age: number = 30;
let isStudent: boolean = false;

// statements

// - if statement
if (age > 18) {
    console.log(`${firstName} is an adult.`);
}

// else if statement

else if (age === 18) {
    console.log(`${firstName} just became an adult.`);
}

// else statement
else {
    console.log(`${firstName} is a minor.`);
}






// Loops

// - for loop
for (let i = 0; i < 5; i++) {
//      start ; stop ; step
    console.log(`Iteration ${i}`);
}


// - while loop
let count: number = 0;
while (count < 5) {
    console.log(`Count is ${count}`);
    count++;
}



// - do-while loop
let index: number = 0;
do {
    console.log(`Index is ${index}`);
    index++;
} while (index < 5);




// - switch statement
let dayOfWeek: number = 3;

switch (dayOfWeek) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day of the week.");
}






// - functions

// - function declaration
function greet(name: string): string {
    return `Hello, ${name}!`;
}




// example: write a code to calculate the average of 3 numbers

function calculateAverage(num1: number, num2: number, num3: number): number {
    const sum: number = num1 + num2 + num3;
    const average: number = sum / 3;
    return average;
}

// Example usage
const averageResult: number = calculateAverage(10, 20, 30);
console.log(`The average is: ${averageResult}`);





// datatypes

// - string
let city: string = "New York";

// - number
let temperature: number = 25.5;

// - boolean
let isRaining: boolean = true;

// - array
let fruits: string[] = ["Apple", "Banana", "Cherry"];

// - object
let person: { name: string; age: number } = {
    name: "Bob",
    age: 40
};


function calculateAverageByArray(numbers: number[]): number {
    let sum: number = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    const average: number = sum / numbers.length;
    return average;
}

// Example usage
const averageArrayResult: number = calculateAverageByArray([10, 20, 30, 40]);
console.log(`The average of the array is: ${averageArrayResult}`);


const numbersArray: number[] = [5, 10, 15, 20];
console.log(numbersArray[0]);


const personObject: { name: string; age: number } = {
    name: "Charlie",
    age: 25,
    isMarried: false
};
console.log(personObject["name"]);

const matrix: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(matrix[0][0]);


const nestedObject: { name: string; details: { age: number; city: string } } = {
    name: "David",
    details: {
        age: 35,
        city: "Los Angeles"
    },
    friends: [
        { name: "Eve", details: { age: 28, city: "Chicago" } },
        { name: "Frank", age: 32 },
        { name: "Grace", details: { age: 30, city: "Miami" } },
        { name: "Heidi", details: { age: 27, city: "Seattle" } }

    ]
};
console.log(nestedObject.friends[0].details.age);


