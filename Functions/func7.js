
let age_cal=(ali_age,brother_gap,sister_gap)=>{
    let brother_age= ali_age + brother_gap
    let sister_age=ali_age-sister_gap
    return `brother age is ${brother_age}  sister age is ${sister_age} `


}
let result=age_cal(34,4,7)
console.log(result)