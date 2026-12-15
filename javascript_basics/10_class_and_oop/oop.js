const user = {
    username: "anushka",
    logincount : 10,
    signIn : true,

    getuserdetail : function(){
        console.log("got user details from database");
        console.log(`Username : ${this.username}`);//without this it will give error 
    }
}
console.log(user.username);
console.log(user.getuserdetail());

//this keyword is used to refer to the current object 
console.log(this);//refer to global object in node js and window object in browser


//new is used to create an instance of a class or object constructor
//const promiseone = new Promise()
//const promisetwo = new Day() 

function User(username,logincount,signIn){
    this.username = username;//this rhs is variable and lhs is property of object that is passed in constructor
    this.logincount = logincount;
    this.signIn = signIn;

    return this  // access all the properties of of object
}

//new -- create an empty object called instance   ==> each time a new object is created
//call a constructor function
//every argument of this keyword inject in new object 
//return this keyword to access all the properties of object
const userone = new User("anushka", 10,true);
const usertwo = new User("anamika", 15,true);//new reduce overwrite
console.log(userone);
console.log(usertwo);