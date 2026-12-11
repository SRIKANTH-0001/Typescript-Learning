//I. Utility Types -These are pre-defined types and It makes new type by modifying the properties of Existing typ.
    
    // 1. Partial<Type> - It makes all the properties in the existing type as "optional"

        interface Student{
            sId:number;
            sName:string;
            sPhone:number;
            passed?:boolean;
        }

        type newStudent=Partial<Student>;

        const s1:newStudent={
            sName:"SRIKANTH K",
            passed:true
        }

        console.log(s1);

    // 2. Required<Type> - It makes all the properties of the existing type as "Mandatory".

        interface Employee{
            empId:number;
            empName:string;
            isMarried?:boolean;
        }

        type newEmployee=Required<Employee>;

        const emp1:newEmployee={
            empId:9001,
            empName:"SRIKANTH K",
            isMarried:true
        }

        console.log(emp1);

    //3. Readonly<Type> - It doesn't allow to overwrite the value of any property after it's initialization.

        type favVeg={
            vegName:string,
            vegPrice:number
        }

        type newFavVeg=Readonly<favVeg>;

        const favVeg1:newFavVeg={
            vegName:"Snake guard",
            vegPrice:46
        }

        console.log(favVeg1);

        //favVeg1.vegPrice=38; - It throw the error because,newFavVeg contains "Readonly" type.

        
        
    // 4. Pick<Type> - It creates the new type ,by selecting specific properties of already existing type.

        interface favFruit{
            fName:string;
            fPrice:number;
            sellerName:string;
            GST:number
        }

        type newFavFruit=Pick<favFruit,"fName"|"fPrice">;

        const myFavFruit:newFavFruit={
            fName:"Banana",
            fPrice:90
        }

        console.log(myFavFruit);
        
    //5. Parameters<typeof --functionName--> - It's used to extract the parameters from the funtion type as a "tuple".

        function productDetails(prodName:string,prodPrice:number):string{
            return `You Ordered the Product Named : \n${prodName}\nIt cost around : \n${prodPrice}`;
        }

        // console.log(typeof productDetails);

        type prodParams=Parameters<typeof productDetails>;

        const prodInfo:prodParams=["Mobile Back Cover",350];

        console.log(prodInfo);
        
    //6. Record<Keys,Type> - Used to construct the object type where it's keys taken from existing type property Keys and We have to assign the common value type.

        type StudentRegNum=9001|9002|9003;

        type StudentType=Record<StudentRegNum,string>;

        const StudInfo:StudentType={
            9001:"SRIKANTH K",
            9002:"SABARI",
            9003:"Surya P"
        }

        console.log(StudInfo);

    //7. Exclude< Type,-- Member to Exclude -- > - It's one of Utiliy type and used to create the new Type by excluding the members of already existing one.
                // It's only applicable for the union all members , not for the Object properties.

        type Status="New"|"Acknowledge"|"Resolved";

        type StatusType=Exclude<Status,"New">;

        const ThreatStatus:StatusType="Acknowledge";

        //We can't give the value as "New" cz, we have added it on the Exclude utility type

        console.log(ThreatStatus);

    //8. Omit<Type,Property> - It's used to create the type with existing properties of another type except specified properties.

        interface Bird{
            birdName:string;
            birdColor:string;
            birdPrice:number;
        }

        type newBird=Omit<Bird,'birdPrice'>;

        const myBird:newBird={
            birdName:"Parrot",
            birdColor:"Light green"
        }

        console.log(myBird);
        
        
        