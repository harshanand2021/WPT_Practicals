var arr = [10, 20, 30, 40, 50, 60, 70, 80, 90];

export async function squareOfEachElementOfArray() {

    return arr.map((val) => val*val)
}

console.log(squareOfEachElementOfArray())

// squareOfEachElementOfArray.then(console.log(sq)).catch(err => console.err(err))


// 2.Create a async function which square each elements of the array and return the array
