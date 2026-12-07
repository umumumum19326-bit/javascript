let price=100
let quantity=3
let discount_per=10
let dis=0
let final_price=(price,quantity_per,discount)=>{
     dis=(discount_per/price)*100
  return (price*quantity)-(dis*quantity)

}
let sub_final=final_price(price,quantity,discount_per)
console.log(sub_final)