function user(email,password){
    this._email = email;
    this._password = password;

    //to overwrite the attribute
    Object.defineProperty(this,'email',{
        get:function(){
            return this._email.toUpperCase();
        },
        set:function(value){
            this._email = value;
        }
    }) 
    
    Object.defineProperty(this,'password',{
        get:function(){
            return `${this._password}annu`;
        },
        set:function(value){
            this._password = value;
        }
    })  
}

const userOne = new user("a@chat.com","1234");
console.log(userOne.email);
console.log(userOne.password);