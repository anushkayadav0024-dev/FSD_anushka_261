const mynumers = [1, 2, 3, 4, 5, 6, 7];
const newnum = mynumers.map((num)=>num+10)
console.log(newnum)

//chaining
const newnums = mynumers
                    .map((num)=>num*10)
                    .map((num)=>num+10)
                    .filter((num)=>num >=50)
console.log(newnums) // [50, 60, 70, 80]