str1 = prompt("Enter a string")

condition = str1.endsWith("t")
if (condition)
    document.write(`<h3>${str1} ends with t </h3>`)
else
    document.write(`<h3>${str1} doesn't end with t </h3>`)