let obj={
    employ1:{
        name:"usman",
        salary:10000
    },
    employ2:{
        name:"usman",
        salary:100009
    },
    employ3:{
        name:"usman",
        salary:100050
    },
    employ4:{
        name:"usman",
        salary:190000
    },
    employ5:{
        name:"usman",
        salary:1000
    },
}
let sum=0
for(let key in obj){
    sum=sum+obj[key].salary

}
console.log(sum)