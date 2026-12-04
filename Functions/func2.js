let num1 = 23
let num2 = 12
let num3 = 100
let sort = (n1, n2, n3) => {
    if ((n1 > n2) && (n1 > n3)) {
        console.log(`${n1} is greater `)
    }
    else if ((n2 > n1) && (n2 > n3)) {
        console.log(`${n2} is greater `)
    }
    else if ((n3 > n1) && (n3 > n2)) {
        console.log(`${n3} is greater `)
    }
    if ((n1 < n2) && (n1 < n3)) {
        console.log(`${n1} is smaller `)
    }
    else if ((n2 < n1) && (n2 < n3)) {
        console.log(`${n2} is smaller `)
    }
    else if ((n3 < n1) && (n3 < n2)) {
        console.log(`${n3} is smaller `)
    }
    // else if ((n1 > n2 && n1 < n3) || (n1 < n2 && n1 > n3)) {
    //     console.log(`${n1} is medium`)
    // }
    // else if ((n2 > n1 && n2 < n3) || (n2 < n1 && n2 > n3)) {
    //     console.log(`${n2} is medium`)
    // }
    // else if ((n3 > n1 && n3 < n2) || (n3 < n1 && n3 > n2)) {
    //     console.log(`${n3} is medium`)
    // }
    
   


}
let result = sort(num1, num2, num3)
console.log(result)