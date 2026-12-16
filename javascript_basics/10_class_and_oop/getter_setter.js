class user {
    constructor(email,password){
        this.email = email;
        this.password = password;
    }

    get password(){
        return `${this._password}anuu`;
    }
    set password(value){
        return this._password = value;
    }

    get email(){
        return this._email.toUpperCase();
    }
    set email(value){
        this._email = value;
    }
}

const userone = new user("a@email.com","1234");
console.log(userone.email);
console.log(userone.password);