let start = 1
let end = 10
let table_of = 5
let table = (start, end, table_of) => {
    let rows = []

    for (let count = start; count <= end; count++) {
        rows.push(`table of ${table_of} X ${count} = ${table_of * count}`)
    }

    return rows
}
let result = table (3, 10, 5)
console.log(result) 