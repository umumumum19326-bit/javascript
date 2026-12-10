let obj={
    name:"Usman",
    slary:100
}
let func=(obj)=>{
  return  delete (obj.name)
}
func(obj)
console.log(obj )