let obj = {
    product1: {
        name: "shampo",
        price: 1000
    },
    product2: {
        name: "lays",
        price: 10
    },
    product3: {
        name: "car",
        price: 1000000
    },
    product4: {
        name: "biscut",
        price: 10
    },
    product5: {
        name: "airplne",
        price: 1000000000
    },



}

for(let key in obj){
  if(obj[key].price>=100){
    console.log(obj[key])


  }
}