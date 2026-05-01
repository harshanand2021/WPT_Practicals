var arr = [1,2,3,4,5,6]

export async function sumOfAllElements(arr) {
    sum = 0;
    for (var i of arr) {
        sum = sum + i;
    } 
    return sum;
}

sumOfAllElements().then(sum => console.log(sum)).catch(err => console.log(err));










// Use Promises(then and catch):
// 1.Create a async function which takes an array and return sum of all elements of array 
