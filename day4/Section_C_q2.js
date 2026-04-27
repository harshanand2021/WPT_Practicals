var i = prompt("Enter String")
var n = i.length
for (var k = 0; k < n; k++){
    if (i[k] != i[n - k - 1]) {
        break
    }
}
if(k < n)
    document.write("Not a Palindrome")
else
    document.write("Given string is Palindrome")




// 2.Write a code to check the given string is palindrome or not. (abba)