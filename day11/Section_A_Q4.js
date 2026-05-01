import "./Section_A_Q1";

let nestedArray1 = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]

let s = 0
const sumArray = async () => {
    nestedArray1.map(nestedArray1.map((val) => val + s))
}

sumArray().then((data) => {
    console.log(data);
})

// <!-- 4.Use map function to iterate on nested array and use question 2 function to get the sum of all elements of
// each nested array and store in its place.(Use Promise.all)
// Input : var arr = [
// [1,2,3],
// [3,4,5],
// [7,8,9]
// ]
// Output: arr = [6,12,24] -->