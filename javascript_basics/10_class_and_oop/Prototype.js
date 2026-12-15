let myName = "Anushka   "
console.log(myName.length);
//length also counts the spaces in the string 
//to remove spaces we use trim() method
console.log(myName.trim().length);

//trim is basic method to remove spaces form both ends of string
//so we use truelength to get the actual length of string without spaces


let myheros = ['thor','spiderman']

let heropower = {
    thor : 'hammer',
    spiderman : 'sling',

    getSpiderPower : function(){
        console.log(`spiderman power is ${this.spiderman}`);
    }
}

Object.prototype.Anushka = function(){        //prototype is used to add new properties and methods to existing objects
    console.log(`anushka is present in all objects`);
}

Array.prototype.hey = function(){
    console.log(`hey i am present in all arrays and its upper layer objects`);
}
//heropower.Anushka()
myheros.Anushka()
myheros.hey()
//heropower.hey() //give error ==> heropower is not an array so it will not have access to method hey() 



//inheritance 
const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport //inherit the properties of TeachingSupport object
}

Teacher.__proto__ = User //teacher object inherit the property of user object

// modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUsername = "ChaiAurCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUsername.trueLength()
"hitesh".trueLength()
"iceTea".trueLength()