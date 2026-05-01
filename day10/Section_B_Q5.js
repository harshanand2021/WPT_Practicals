exports.greet = function () {
    date = new Date()
    if (date.getHours() < 12) {
        console.log("Good Morning");
    }
    else if (date.getHours() > 12 && date.getHours() < 17) {
        console.log("Good Afternoon");
    }
    else {
        console.log("Good Evening");
    }
}



// 5. Create a user defined local module greeting.js containing a function greet() that greets user 
// based on time of the day. If its morning, greet user as "Good morning", if its afternoon, greet 
// user as "Good Afternoon" else as "Good Evening" Create a main module that will bring in the 
// greeting.js module and invoke the greet function Take time from user, like hour:minutes 

