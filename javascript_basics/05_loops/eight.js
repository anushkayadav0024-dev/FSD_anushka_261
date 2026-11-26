//reduce
// const sum = array.reduce(
//     (accumulator, currentValue) => accumulator + currentValue,
//     initialValue
// );

const mynums = [1,2,3]

const mytotal = mynums.reduce(function(acc,currval){
    console.log(`acc :${acc} and currval : ${currval}`)
    return acc+currval
},3)
console.log(mytotal) // 6

//using arrow function
const mytotal1 = mynums.reduce((acc,currval)=>acc+currval,0)
consoel.log(mytotal1)