var c= 300//global scope

//{} - this define scope

if(true){
    let a=10
    const b=20
    var c = 30
}

//console.log(a);
//console.log(b);
// a and b is not working outside the scope but variable declared with var is accessable
console.log(c);// it gives 30 not 300 so occur confusion so not preferrable to use

//global value access anywhere in the code and local value are accessable only inside the scope

function one(){
    const username= "anushka"

    function two(){
        const website  = "youtube"
        console.log(username);
    }
    //console.log(website);//it is not accessible here website is outside the scope

    two();
}
one()
//username is not accessible here

//...............intresting................

addone(5)//easily access addone function
function addone(num){
    return num+1
}

//addtwo(5)//not access addtwo funtion due to declaration type
const addtwo = function(num){
    return num+2;
}
addtwo(5);

//hoisting decides how to declare and access fuction