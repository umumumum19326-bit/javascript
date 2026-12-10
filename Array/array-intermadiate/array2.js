// [ ] 6. Remove duplicate values from an array.
let arr=[1,2,3,43,45,654,33,3,2,1,3]
let arr2=[]
let lmun=arr[1]
let slnum=arr[1]
for(i=0;i<arr.length;i++){
    if(lmun<arr[i]){
        lmun=arr[i]
        // console.log(lmun)
    }
    else if(slnum<arr[i] && slnum!==lmun){
        slnum=arr[i]
        // console.log(slnum)
    }
}
console.log(slnum )
console.log(lmun)