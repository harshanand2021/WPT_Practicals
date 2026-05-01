
exports.f = function () {
    var fileRead = require("fs")
    fileRead.readFile("readFile.txt", function (err, data) {
        var numbers = data.toString().split(",");
        var num1 = Number(numbers[0])
        var num2 = Number(numbers[1])
        var sum = num1 + num2;

        console.log(sum);
        fileRead.writeFile("writeFile.txt", `${sum}`, function () {

        })
    })


}
