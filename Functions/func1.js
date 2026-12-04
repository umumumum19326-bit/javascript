let calculater=(n1,n2,n3,oprator)=>{
    if(oprator=="+"){
        return n1+n2+n3
    }
    else if(oprator=="-"){
        return n1-n2-n3
    }
    else if(oprator=="*"){
        return n1*n2*n3
    }
    else if (oprator=="/"){
        return n1/n2/n3
    }
    else{
        console.log(error)
    }

}
let a=10
let b=20
let c=30
let result=calculater(a ,b ,c,"* ")
console.log(result)