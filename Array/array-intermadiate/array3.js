// [ ] 6. Remove duplicate values from an array.
let arr = [1, 2, 3, 43, 45, 654, 33, 3, 2, 1, 3]
let res = [];



for(let key of arr){
    if(res.indexOf(key)==-1){
        res.push(key)
    }
}
console.log(res)