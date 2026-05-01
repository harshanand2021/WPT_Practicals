// 1.Write a code to print fibonacci number till 100

exports.fibonacci = function () {
    var a = 0;
    var b = 1;
    var result = 0;
    console.log(a);
    while (result <= 100) {
        result = a + b;
        a = b;
        b = result;
        console.log(a, " ");
    }


        // 0 1 1 2 3 5 8 13 ...
    }



// 2.Write a code to write table of 3 to file



// 3.Read data from file(create a dummy file and write some data in it)