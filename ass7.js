let units=250;
if (units<=100){
    units=units*10;
    console.log("your bill is " + units)
}
else if(units<=200){
    units=units*15
     console.log("your bill is " + units)
}
else if (units>200){
    units=units*20
    console.log("your bill is " + units)
}
else{
    console.log("get a meter")
}