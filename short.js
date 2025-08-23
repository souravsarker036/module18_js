const numbers =[2,4,1,3,6,5]
// console.log(numbers)
numbers.sort();
// console.log(numbers)

const friends=['sakib','nakib','akib','rakib']
friends.sort();
// console.log(friends)

const ages =[1,5,4,100,15,2,8,28]
// ages.sort();
// console.log(ages)

// ascending
const sorted_ages = ages.sort(function(a,b){return a-b})
// console.log(sorted_ages)

// descending
const sorted_ages_desc = ages.sort(function(a,b){return b-a})
console.log(sorted_ages_desc)