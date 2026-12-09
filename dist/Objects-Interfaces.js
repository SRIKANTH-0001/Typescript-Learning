const myBike = {
    bName: "RX100",
    bColor: "Blue",
    price: 60000
};
console.log(myBike);
let customer1 = {
    ownerName: "SRIKANTH K",
    ownerAge: 21,
    ownerBike: {
        bName: "Pulsor",
        bColor: "Black",
        price: 70589
    }
};
console.log(customer1);
function findArea(rec) {
    return rec.width * rec.height;
}
let values = {
    width: 10,
    height: 9
};
console.log(findArea(values));
let Age;
Age = "Twenty One";
console.log(Age);
Age = 21;
console.log(Age);
Age = null;
console.log(Age);
function add(first, second) {
    if (typeof first === "string" && typeof second === "string") {
        console.log(`After concatenating the given two strings :--> ${first.concat(second)}`);
    }
    else if (typeof first === "number" && typeof second === "number") {
        console.log(`Addtion of given values :${first + second}`);
    }
    else {
        console.log("You have passed the wrong type of Data");
    }
}
add(10, 90);
add("Srikanth", "Kumar");
let response = "Yes";
console.log("You have choosen the choice as : " + response);
const product1 = {
    pName: "Water Bottle",
    pCost: 240,
    isOrdered: "Yes"
};
console.log("Your Product Details!...........");
console.log(product1);
let add1 = (a, b) => a + b;
console.log(`Addition of given numbers : ${add1(78, 90)}`);
const s1 = [1001, "Srikanth K"];
console.log(s1);
export {};
