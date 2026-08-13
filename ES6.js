/*function findLargest(...numbers) {
    return Math.max(...numbers);
}

console.log(findLargest(12, 45, 7, 89, 23));
console.log(findLargest(5, 99, 34, 67, 10, 150));
console.log(findLargest(1000, 2500, 1800, 3200, 2900));

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

let result = fruits.slice(1, 4);

console.log(result);
console.log(fruits);*/

//Arrow Fuctions: Short Cut / One Line Function of the traditional function

/*const add = (a, b) => a + b;

console.log(`SUM OF 5 and 10 is: ${add(5, 10, 15, 20)}`);

// adding multiple numbers using rest operator and reduce method
const addMultiple = (...numbers) => numbers.reduce((acc, curr) => acc + curr, 0);

console.log(`SUM OF 5, 10, 15 and 20 is: ${addMultiple(5, 10, 15, 20)}`);

//finding largest number using rest operator and Math.max method
const largestNumber = (...numbers) => Math.max(...numbers);

console.log(`Largest number among 5, 10, 15 and 20 is: ${largestNumber(5, 10, 15, 20)}`);

const cars = ['BMW', 'Audi', 'Mercedes', 'Toyota', 'Honda'];

console.log(`Cars are: ${cars}`);

cars.push('Ford');
console.log(`Cars after adding Ford are: ${cars}`);

cars.pop();
console.log(`Cars after removing last car are: ${cars}`);

const slicedCars = cars.slice(1, 4);
console.log(`Cars using slice(1,4): ${slicedCars}`);
console.log(`Original array after slice: ${cars}`);

const splicedCars = cars.splice(1, 2, 'Kia', 'Hyundai');
console.log(`Removed cars using splice: ${splicedCars}`);
console.log(`Array after splice: ${cars}`);*/

/*const name = "Rahul Rathod";

const [firstName, lastName] = name.split(" ");

console.log(`First Name: ${firstName}`);
console.log(`Last Name: ${lastName}`);*/

/*const name = "Rahul Rathod";

const reversed = name.split("").reverse().join("");

console.log(reversed);*/

/*const students=[
    {name:"Rahul", age:20 , grade:"A"},
    {name:"Ramesh", age:22, grade:"B"},
    {name:"Suresh", age:21, grade:"A"},
    {name:"Mahesh", age:23, grade:"B"}
];

const totalAge = students.reduce((sum, student) => {
    return sum + student.age;
}, 0);

const averageAge = totalAge / students.length;

console.log("Average Age:", averageAge);*/

const studs = [
    {
        name: "Rahul",
        marks: {
            math: 85,
            science: 90,
            english: 80
        },
        rollNo: 101
    },
    {
        name: "Vaishali",
        marks: {
            math: 92,
            science: 88,
            english: 91
        },
        rollNo: 102
    },
    {
        name: "Amit",
        marks: {
            math: 78,
            science: 84,
            english: 76
        },
        rollNo: 103
    }
];


