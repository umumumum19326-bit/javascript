let products={
    product1:10000,
    product2:10,
    product3:10000,
    product4:10,
}
for(let key in products){
    if(products[key]>=1000){
        console.log(products[key])
    }
}