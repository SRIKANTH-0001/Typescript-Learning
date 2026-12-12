//1. Mapped types - It's used to create new type by transforming already existing Type

    //1.1 Creating the optional properties - Here,We are making all the properties of Existing type as optional 

        type adminCredentials={
            aName:string,
            email:string,
            password:string
        }

        type validCredentials={
            [P in keyof adminCredentials]?:adminCredentials[P];
        }

        const adminLogin:validCredentials={
            email:"admin@gmail.com",
            password:"Admin@123"
        }

        if(adminLogin.password==="Admin@123"){
            console.log("Admin Login Successful!");
        }else{
            console.log("Admin login is Failed!");
        }

    //Note:

        // 1.2 We can make the properties of one type as readonly by using following Syntax (ReadOnly Properties)
            // readonly [P in keyof adminCredentials] :adminCredentials[P];

        // 1.3 By using following syntax ,I can give either the mentioned type or the null(Nullable Properties)
            //[P in keyof adminCredentials] :adminCredentials[P] | null;

        // 1.4 Following syntax for prefixing some certain word with already existing keys in the type
            //  [P in keyof Person as `person${Capitalize<string & P>}`]: Person[P];
            
            
//2. Template Literals - It's used to create the new string literal by combining the already existing string literal using template string literal syntax

            type Status="Ordered"|"Confirmed"|"Out for Delivery"|"Delivered";

            type messagetemplate=`Your Order is ${Status}`;

            const customer1:messagetemplate="Your Order is Confirmed";

            const customer2:messagetemplate="Your Order is Out for Delivery";

            console.log("Customer 1 order Status : \n"+customer1);
            console.log("Customer 2 order Status : \n"+customer2);
            

//3. Recursive Interfaces - It's the process of referencing themselves within the definitions itself.

        interface ListNode{
            value:number;
            next?:ListNode;
        }

        const node1:ListNode={value:1};
        const node2:ListNode={value:2,next:node1};

        console.log(node2);
        


// I. Asynchronous Programming 
        //1. Handling the asynchronous tasks with await
            async function greetUser(name:string):Promise<string>{
                await new Promise<void>((resolve)=>{
                    setTimeout(resolve,1000)
                });

                const greet=`Hello ${name}! Have a nice Day...`;
                console.log(greet);
                

                return greet;
            }


            greetUser("SRIKANTH K").then((result)=>{
                console.log("The result of Async funtion : "+result); 
            }).catch((error)=>{
                console.log("Error Occured.\n"+error);
            })

