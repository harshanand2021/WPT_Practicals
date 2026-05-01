class Student {

    constructor(stu_name, email, dept, dob, marks) {
        this.stu_name = stu_name
        this.email = email
        this.dept = dept
        this.dob = dob
        this.marks = marks
    }


}

let stu_marks = [
    {
        "c++": 57,
        "java": 54,
        "ADS": 52,
    },
    {
        "c++": 43,
        "java": 54,
        "ADS": 50,
    },
    {
        "c++": 47,
        "java": 44,
        "ADS": 42,
    }
]

var stu1 = new Student("Ramesh", "ramesh_yadav2003@gmail.com", "DAC", "23-05-2003", stu_marks[0])
var stu2 = new Student("Divyansh", "divyansh_sharma2000@gmail.com", "DAC", "21-06-2000", stu_marks[1])
var stu3 = new Student("Brijesh", "brijesh_parmar1999@gmail.com", "DAC", "17-05-1999", stu_marks[2])


console.log(stu1);
console.log(stu2);
console.log(stu3);