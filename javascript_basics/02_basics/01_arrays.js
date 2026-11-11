const myArr=[1,2,3,4,5]
// can not have fixed size
//access through index and index start from 0
console.log(myArr[0]);
//make shallow copy - same reference copy
// deep copy - refer duplicate copy

const arr = new Array(1,2,3,4,5)
console.log(arr[2]);

//methods
arr.push(6)
arr.push(8)
arr.pop()
arr.unshift(9) // add value at front of array
arr.shift() // run without parameter and used to remove unshift value
console.log(arr);
console.log()
console.log("A ",arr);

const myn1 = arr.slice(1,3)// run till less than last given value 
console.log(myn1);
console.log("B ",arr);

const myn2 = arr.splice(1,3)//manipulate/remove values from original array and take last value too 
console.log(myn2);
console.log("C ",arr);
