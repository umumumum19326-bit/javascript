let ali_age=20
let brother_gap=3
let sister_gap=2
let age_cal=(ali_age,brother_gap,sister_gap)=>{
    let brother_age= ali_age + brother_gap
    return console.log(`brother age is ${brother_age}`)
    let sister_age= ali_age-sister_gap
    return console.log(`Sister agve is ${sister_age}`)

}
let result=age_cal(ali_age,brother_gap,sister_gap)