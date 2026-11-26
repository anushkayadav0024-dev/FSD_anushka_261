const coding = ["js","html","css","react","nodejs"]

coding.forEach( (item) =>{
    console.log(item);
})
//foreach does not return any value, just iterate

const mynum = [1,2,3,4,5,6,7,8,9,10]
// const newNums = mynum.filter((num)=> num > 4)
// console.log(newNums) // [5,6,7,8,9,10]

//if scope open then have too return value otherwise undefined
// const newNums = mynum.filter((num)=> {
//     return num > 4
// })
// console.log(newNums)

//other method as filter
const newnum= []
mynum.forEach((num)=>{
    if(num > 4){
        newnum.push(num)
    }
})
console.log(newnum) // [5,6,7,8,9,10]