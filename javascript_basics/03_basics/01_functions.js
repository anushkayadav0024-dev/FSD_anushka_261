function saymyname(){
    console.log("A")
    console.log("N")
    console.log("U")
    console.log("S")
    console.log("H")
    console.log("K")
    console.log("A")
}

saymyname()

function sum(num1,num2){// num are parameter
    console.log(num1+num2);
}
sum(3,4);//function calling by passing arguments
//console.log(sum) // does not give output because finction is not returning anything

function username(user){// also pass default parameter to avoid undefined value as (user = "anshika")
    if(user === undefined){
        return "please enter your name";
    }
    result = `${user} is logged in here`;
}
result = username("anushka")// if here you do not pass anyparameter then it will give undefined as output
console.log(result);



