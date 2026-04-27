let num = "1,2,3,4,5,6,7,8,9"

num = num.split(',')

for (let i = 0; i < num.length; i++){
    console.log(num[i] )
}


for (let i = 0; i < num.length; i++){
    if(num[i] % 2 == 0)
        console.log(num[i])
}






// num="1,2,3,4,5,6,7,8,9"
// Note:Use num string in below questions:
// 1.Print only numbers not comma
// 2.Print all even numbers