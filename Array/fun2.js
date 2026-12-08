let arr=[1,2,3,4,54,6,7,8,9,10]
let sum=(arr)=>{
    total=0
arr.forEach(i => {
   total=total+i
    
});
return total
 
}

let res=sum(arr)
console.log(res)