function setUserName(username){
    //complex DB calls
    this.username = username;
    console.log("called")
}

function CreateUser(username,email,password){
    setUserName.call(this, username)

    this.email = email;
    this.password = password;
}
const chai = new CreateUser("chai", "chai@example.com", "123");
console.log(chai);