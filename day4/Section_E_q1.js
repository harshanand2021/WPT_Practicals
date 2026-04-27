let word = prompt("Enter String")
word = word.split(" ")
// word = word.repeat(1);
console.log(word)
newWord =[]
for (i = 0; i<word.length; i++) {
    if (!newWord.includes(word[i]))
        newWord[i] = word[i];
}

console.log(newWord);
// for (let i = 0; i < word.length; i++)
// {
//     let duplicate = word.includes(word.charAt(i))
// }

// let n = word.length
// for (let i = 0; i<n; i++){
//     let w1 = word.charAt(i)
//     for (let j = 0; j < n; j++){
//         if (j == i) {
//             continue
//         }

//         if (w1 == word[j]) {
//             // w1.split()
//         }
//     }
// }





// 1.Write a code to take string input from user and remove duplicate words.



// Note: Use document.getElementById function and input tag to take input in Section F 
// and Section G