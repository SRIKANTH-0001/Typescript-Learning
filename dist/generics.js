//Generics - It allows us to create reusable functions,classes and interfaces that can work with diff. DataTypes 
//         - While maintaining the type safety Ex..,<T> ,<T><U>
//1. Generic Function - A generic function can accept and return different types of data
function Students(student) {
    return student;
}
let name = Students("SRIKANTH K");
let age = Students(21);
let dept = Students("CSE");
let percentage = Students(78.43);
console.log(`Name: ${name} \nAge: ${age} \nDepartment: ${dept} \nPercentage: ${percentage}%`);
console.log("________________________________________________________________________________");
//2. Generic function with Array - A function that accepts an array with different types
function listOfItems(items, nameOfList) {
    console.log(`List of items you  gave : \n${nameOfList}`);
    console.log(items);
}
let vegetables = ["Carrot", "Potato", "Tomato", "Beans", "Onion"];
let fruits = ["Apple", "Orange", "Banana", "PineApple", "JackFruit"];
let price = [80, 70, 20, 150, 200];
listOfItems(vegetables, "Vegetables");
listOfItems(fruits, "Fruits");
listOfItems(price, "Prices");
export {};
