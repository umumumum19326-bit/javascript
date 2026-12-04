let start=0
let stop0=10
let skip=3
let counter =(start,stop,skip)=>{
    while(start<=stop){
        start++
        if(start==skip){
            continue
        }
        console.log(start)
    }

}
let custom_counter=counter(start,stop0,skip)
console.log(custom_counter)
