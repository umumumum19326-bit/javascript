



// [ ] 5. Find the largest number in an array.
// [ ] 6. Find the smallest number in an array.
// [ ] 7.


// [ ] 10. Search for a specific number in an array and check whether it exists.




// ===================

// ============

// Find the largest number in an array.
let arr=[11,2,3,4,5,34,12,43,34,12]
 let lnum=arr[0]
for (let i = 0; i < arr.length; i++) {
   
    if(lnum<arr[i]){
        lnum=arr[i]
    }

   
}
console.log(lnum)
let snum=arr[0]
for(i=0;i<=arr.length;i++){
    if(snum>arr[i]){
        snum=arr[i]
    }
}
console.log(snum)