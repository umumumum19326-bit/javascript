//  Count how many even numbers are in an array.
let arr=[11,2,3,4,5,34,12,43,34,12]
let evenNum=0
for(i=0;i<arr.length;i++){
    if(arr[i]%2==0){
        evenNum++
    }
}
console.log(evenNum)
// [ ] 8. Count how many odd numbers are in an array.
let oddNum=0
for(i=0;i<arr.length;i++){
    if(arr[i]%2!==0){
        oddNum++
    }
}
console.log(oddNum)

