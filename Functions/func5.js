let start = 1
let end = 10
let table_of = 5
let table = (start, end, table_of) => {
    // while(start<=end){
    //     console.log(`table of ${table_of} X ${start} = ${table_of * start}`)
    //     start++
    // }
    for (let count = start; count <= end; count++) {
        console.log(`table of ${table_of} X ${count} = ${table_of * count}`)
    }
}
let result = table (3, 10, 5)
console.log(result)