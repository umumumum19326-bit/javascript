let arr = [1, 2, 3, 4, 54, 6, 7, 8, 9, 10]






let fuc = (arr) => {
    let evens=[];
    arr.forEach(i => {

        if (i % 2 == 0) {
            evens.push(i)



        }
       
    });
 return evens

}
let res = fuc(arr)
console.log(res)



