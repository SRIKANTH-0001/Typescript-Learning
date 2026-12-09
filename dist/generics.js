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
console.log("_____________________________________________________________________________");
//3. Multiple Generic Type Parameters - A generic function can use multiple type parameters to work with 
// - different types simultaneosly
console.log("Given Employee Details");
function empDetails(eNum, eName) {
    console.log(`Employee Id : ${eNum} - Employee Name: ${eName}`);
}
empDetails(80001, "SRIKANTH K");
empDetails(80002, "Dhanush E");
empDetails(80003, "Hariharan M");
empDetails(80004, "Surya P");
console.log("_________________________________________________________________________________");
//4. Generic with constraints - It's used to restrict the types which we are using inside the function.
console.log("The length of given Values ?");
function obtainLength(values) {
    return values.length;
}
let Name = "SRIKANTH K";
let animals = ["Tiger", "Zebra", "Deer", "Bear", "Hen"];
console.log(`${obtainLength(Name)}`);
console.log(`${obtainLength(animals)}`);
console.log("_________________________________________________________________________________");
function displayDistName(name) {
    console.log("Your District Name: " + name.name);
}
const Srikanth = {
    name: "KRISHNAGIRI"
};
const Dhanush = {
    name: "Cuddalore"
};
const Hariharan = {
    name: "Pondicherry"
};
displayDistName(Srikanth);
displayDistName(Dhanush);
displayDistName(Hariharan);
console.log("__________________-_____________________________________-_________");
const subNum = {
    key: "Subject_Code",
    value: 90001
};
const subName = {
    key: "Subject_Name",
    value: "Tamil"
};
console.log(subNum);
console.log(subName);
console.log("__________________-_____________________________________-_________");
const userResponse = {
    status: 201,
    success: true,
    data: {
        userId: 7001,
        userName: "SRIKANTH K"
    }
};
console.log(userResponse);
console.log("__________________-_____________________________________-_________");
export {};
