// <!-- 3.Use The question 2 return array as input for the question 1 -->

var arr1 = [100, 400, 900,1600, 2500, 3600,4900, 6400, 8100]

const arrSum = arr1.reduce((acc, curr) => acc + curr, 0)
console.log(arrSum);

// const arr_sum = arr2.reduce((acc, curr) => acc + curr, 0)

// const arrSum = { ...arr1 }.reduce(
//     (acc, curr) => acc + curr, 0
// );
// console.log(arrSum);