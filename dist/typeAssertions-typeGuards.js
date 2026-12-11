// Note:
//Type Assertions and Type Guards can be used when we don't know the type of value
const rawResponse = '{"userId":2001,"userName":"srikanth k"}';
const user = JSON.parse(rawResponse);
console.log(`User Id : ${user.userId} \nUserName : ${user.userName.toUpperCase()}`);
console.log("________________________________________________________________________________");
const adminResponse = '{"email":"admin@gmail.com","password":"Admin@123"}';
const rawRes = JSON.parse(adminResponse);
if (rawRes.password === "Admin@123") {
    console.log("Admin login is successfull!.....");
}
//II. Type Guards - It's a runtime check and that narrow the value from a broader type to some specific type
//1.typeof Type Guard - It narrow the primitive types such as string,number and boolean
function totalAmount(subTotal, tax) {
    if (typeof tax == "number") {
        return tax + subTotal;
    }
    return subTotal;
}
console.log(`Total Amount You have to pay is : ₹` + totalAmount(150, 2));
console.log(`_________________________________________________________________`);
function move(vehicle) {
    if ("drive" in vehicle) {
        vehicle.drive();
    }
    else if ("ride" in vehicle) {
        vehicle.ride();
    }
    else if ("pedal" in vehicle) {
        vehicle.pedal();
    }
    else {
        vehicle.sail();
    }
}
const lorry = {
    drive: () => console.log("I'm driving Lorry")
};
const cycle = {
    pedal: () => console.log("I'm Pedalling Cycle")
};
const bike = {
    ride: () => console.log("I'm riding my bike")
};
const boat = {
    sail: () => console.log("I'm sailing the boat")
};
move(lorry);
move(cycle);
console.log("______________________________________________________________________________");
function isSuccess(res) {
    return res.ok == true;
}
function handleResult(res) {
    if (isSuccess(res)) {
        console.log("Your Order Id is : " + res.data.orderId);
        console.log("Amount to Pay (online Payment Only): $" + res.data.amount);
    }
    else {
        console.log("Error has occured! \n" + res.message);
    }
}
const successRes = {
    ok: true,
    data: {
        orderId: 93487,
        amount: 876
    }
};
const failureRes = {
    ok: false,
    message: "Internet Connection Interrupted!"
};
handleResult(successRes);
console.log("______________________________________________________________________________");
export {};
