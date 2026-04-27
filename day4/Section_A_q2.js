let fruit_list = [] // Empty list of fruits

// for (var i = 0; i <= 5; i++){
//     let fruit = prompt("Enter a name of fruit")
//     fruit_list.push(fruit)
// }

var fruit=[]
for (var i = 0; i <= 5; i++){
    let vr = prompt("Enter the fruit name ")
    fruit[i] = vr
}

var htmlstr = '<ul>'
for (var i = 0; i <= 5; i++){
    htmlstr = htmlstr + '<li>' + fruit[i] + '</li>'
}
htmlstr = htmlstr + '</ul>'
document.write(htmlstr)

// document.write(`
//     <h3>Fruits List<h3>
//     ${fruit_list.map((fruit) => fruit)}
//     `)