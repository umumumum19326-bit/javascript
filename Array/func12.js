// 10. Search for a specific number in an array and check whether it exists.
let arr=[11,2,3,4,5,34,12,43,34,12]
let num=43
let found=false

for(i=0;i<arr.length;i++){
    if(num==arr[i]){
        found=true
        break
    }
    
    
}
if(found){
    console.log("this number exit")
}
else{
    console.log(`this number does not exit`)
}