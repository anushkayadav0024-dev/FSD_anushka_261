const useremail = "anu@gmail"

if(useremail){
    console.log("got user email");
}
else{
    console.log("do not have user email");
}

// falsy values

//false,0,-0,BigInt On , "" , null , undefined , NaN

//truthy value

//"0", 'false' , " " , [] , {} , function(){} ==> string 


let useremails = [ ]
if(useremails.length === 0){
    console.log("array is empty"); 
}

const emptyobj = {}
if(Object.keys(emptyobj).length === 0){
    console.log("Object is empty");
}


// 0 == false == ''


// nullish coalescing operator (??): null undefined
// used to handle error
let val1,val2,val3,val4;
val1 = 5??10 // output 5
val2 = null ?? 10 //output 10
val3 = undefined ?? 15 // output 15

// there is null or undefined then output is the value next to then

val4 = null ?? 10 ?? 15
console.log(val1);
console.log(val2);
console.log(val3);
console.log(val4);


// Ternary operator 
//condition ? true:false

const iceteaprice = 100
iceteaprice >= 80 ? console.assert.log("less than 80 ") : console.log("more than 80")