//if(condition)
// consition => > , < , <= , >= , == , != , ===[strict checking] , !== 

// const score= 200
// if(score > 100){
//     let power = "fly"
//     console.log(`user power : ${power}`);
// }
// else{
//     console.log(`user power : ${power}`);
// }

//nested if-else
// const balance = 1000
// if(balance < 500){
//     console.log("less than 500")
// }   else if(balance  < 750){
//     console.log("balance is less than 750")
// }  else if(balance < 1000){
//     console.log("balance is less than 1000")
// }
// else{
//     console.log("balance is equal to 1000 or more than 1000")
// }


//check multiple condition
let userloggedin = true;
let useremail = true;
if(userloggedin && useremail){
    console.log("user is valid")
}

let usergoogle = false;
if(userloggedin || usergoogle){
    console.log("allowed")
}


let usergmail = false;
if(usergmail || usergoogle){
    console.log("allowed")
}
else{
    console.log("not allowed")
}


