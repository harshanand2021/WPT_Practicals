let nums = []

let num1 = prompt("Enter a number")
let num2 = prompt("Enter a number")

console.log("Enter your choice: ")
console.log("1. Add")
console.log("2. Subtract")
console.log("3. Divide")
console.log("4. Multiply")

let choice = prompt("Enter your choice: ")

if (Number(choice) === 1) {

    const result = function () {
        return num1 + num2
    }
    document.write(result)

    // let sum = num1 + num2
    // document.write('<h3>{sum}</h3>')
}

else if (Number(choice) === 2) {

    const result = function () {
        return num1 - num2
    }
    document.write(result)

    // let diff = num1 - num2
    // document.write(`<h3>${diff}</h3>`)
}

else if (choice == 3) {

    const result =  (num1, num2) => {
        if (num2 < 0)
            return -1
        
        return num1 / num2
    }

    if(result)
        console.log(Number(result) )

    else 
        console.log("Enter a valid number")

    // let quotient = num1 / num2
    // document.write(`<h3>${quotient}</h3>`)
}

else if (Number(choice) === 4) {

    const result = function () {
        return num1 * num2
    }
    document.write(result)

    // let product = num1 * num2
    // document.write(`<h3>${product}</h3>`)
}

else {
    document.write(`<h3>Enter a valid choice</h3>`)
}