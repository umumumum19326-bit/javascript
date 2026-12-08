// // 1. Add a new element to the end of an array using push().





// [ ] 7. Sort an array of numbers in ascending order.
// [ ] 8. Merge two arrays into one.
// [ ] 9. Find the second-largest number in an array.
// [ ] 10. Count how many times a particular element appears in an array.

// =================
//  1. Add a new element to the end of an array using push().
let arr=[1,2,3,43,45,654,33,3,2,1,3]
arr.push(2)
console.log(arr)
// [ ] 2. Remove the last element using pop().
arr.pop()
console.log(arr)
// [ ] 3. Create a new array containing only numbers greater than 10 using filter().
let fil_arr=arr.filter((fil)=>{
    return fil>10
})
console.log(fil_arr)
// [ ] 4. Multiply every number in an array by 2 using map().

let multi_arr=arr.map((mult)=>{
    return mult*2
})
console.log(multi_arr)
// [ ] 5. Find the sum of all numbers using reduce().
let sum=arr.reduce((h1,h2)=>{
    return h1+h2
})
console.log(sum)

