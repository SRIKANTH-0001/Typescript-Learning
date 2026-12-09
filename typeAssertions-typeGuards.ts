// Note:
//Type Assertions and Type Guards can be used when we don't know the type of value

//I. Type Assertions - It tells to typescript that I know the type precisely than the compiler can determine

    //1.Using the "as" keyword

        interface apiUser{
            userId:number;
            userName:string;
        }

        const rawResponse:string='{"userId":2001,"userName":"srikanth k"}';

        const user=JSON.parse(rawResponse) as apiUser;

        console.log(`User Id : ${user.userId} \nUserName : ${user.userName.toUpperCase()}`);
        console.log("________________________________________________________________________________");
        

    //2. Using "<>" Angle braces - Instead "as" keyword we can also use "<>"

        interface adminApi{
            email:string;
            password:string
        }

        const adminResponse='{"email":"admin@gmail.com","password":"Admin@123"}';
        const rawRes=<adminApi> JSON.parse(adminResponse);


        if(rawRes.password==="Admin@123"){
            console.log("Admin login is successfull!.....");
        }
        
    
//II. Type Guards - It's a runtime check and that narrow the value from a broader type to some specific type

        //1.typeof Type Guard - It narrow the primitive types such as string,number and boolean
            function totalAmount(subTotal:number,tax?:number):number{
                if(typeof tax=="number"){
                    return tax+subTotal;
                }
                return subTotal;
            }

            console.log(`Total Amount You have to pay is : ₹`+totalAmount(150,2));
            
            console.log(`_________________________________________________________________`);

        //2.in Type guard - It can narrow the object types based on the presence of property.
            interface Lorry{
                drive():void
            }
            interface Bike{
                ride():void
            }
            interface Cycle{
                pedal():void
            }
            interface Boat{
                sail():void
            }

            function move(vehicle:Lorry|Bike|Cycle|Boat):void{
                if("drive" in vehicle){
                    vehicle.drive();
                }else if("ride" in vehicle){
                    vehicle.ride();
                }else if("pedal" in vehicle){
                    vehicle.pedal();
                }else{
                    vehicle.sail();
                }
            }

            const lorry:Lorry={
                drive:()=>console.log("I'm driving Lorry")
            }
            const cycle:Cycle={
                pedal:()=>console.log("I'm Pedalling Cycle")
            }
            const bike:Bike={
                ride:()=>console.log("I'm riding my bike")
            }
            const boat:Boat={
                sail:()=>console.log("I'm sailing the boat")
            }
            
            move(lorry);
            move(cycle);
            console.log("______________________________________________________________________________");
            
            
            //3. User defined type-Guard - It uses the "is" keyword like param is Type - animal is Tiger 
            
            interface ApiSuccess{
                ok:true;
                data:{orderId:number,amount:number};
            }
            
            interface ApiFailure{
                ok:false;
                message:string
            }
            
            type ApiResult=ApiFailure|ApiSuccess;
            
            function isSuccess(res:ApiResult):res is ApiSuccess{
                return res.ok==true;
            }
            
            function handleResult(res:ApiResult){
                if(isSuccess(res)){
                    console.log("Your Order Id is : "+res.data.orderId);
                    console.log("Amount to Pay (online Payment Only): $"+res.data.amount);    
                }else{
                    console.log("Error has occured! \n"+res.message);
                }
            }
            
            const successRes:ApiSuccess={
                ok:true,
                data:{
                    orderId:93487,
                    amount:876
                }
            }
            
            const failureRes:ApiFailure={
                ok:false,
                message:"Internet Connection Interrupted!"
            }
            
            handleResult(successRes);
            console.log("______________________________________________________________________________");