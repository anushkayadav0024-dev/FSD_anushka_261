const user = {
    username : "anushka",
    price:999,

    welcomeMessage:function(){
        //console.log(`${this.username} , welcome to website`);//this refer to current context
        //console.log(this)
//this is empty object here or window object in browser
    }
}
user.welcomeMessage()
user.username = "gungun"
user.welcomeMessage()
//current context changes to gungun

// function chai(){
//     console.log(this)
// }
//chai()
//this is empty object or window object


//.............arrow...............
// const chai=function(){
//     let username = "anushka"
//     console.log(this.username);//username undefined
// }

const chai =()=>{
    let username = "anushka"
    console.log(this);//this is working in arrow funtion too
}
//chai()

//arrowfuntion ==== ()={}\
const addtwo = (num1,num2)=>{
    return num1+num2;//explicit return 
}
const addtwo2=(num1,num2) => (num1+num2)//implicit type declare no need to write return

const addtwo3= (num1 ,num2) =>({username:"anushka"})//to declare object parenthesis with curly braces
console.log(addtwo(3,4))
console.log(addtwo(3,5))
console.log(addtwo(3,6))
