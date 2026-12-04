let price=100;
let discount=30;
let disPrice=(price,discount)=>{
return price-((price/100)*discount)
}
let discount_peice=disPrice(price,discount)
console.log(discount_peice)