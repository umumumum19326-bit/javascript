// [ ] 6. Remove duplicate values from an array.
let arr = [1, 2, 3, 43, 45, 654, 33, 3, 2, 1, 3]
let res = [];



for (let i = 0; i < arr.length; i++) {
    
    
    
    
    for (let j = 0; j < arr.length; j++) {
 
        if (arr[i] == arr[j]) {

            if (res.indexOf(arr[i]) === -1) {
                res.push(arr[i])
                break;
            }
        }
    }
}

console.log(res)