class Employee {


    constructor(emp_name, emp_email, emp_sal, emp_dept) {
        this.emp_name = emp_name
        this.emp_email = emp_email
        this.emp_dept = emp_dept
        this.emp_sal = emp_sal
    }

    // tax;
    calculateTax(sal) {
        let gst = 0.05
        let tax = sal - sal * gst
        return tax
    }

}

let emp1 = new Employee("Ghanshyam", "ghanshyam2001@gmail.com", 570000, "Accounts")
let emp2 = new Employee("Ramesh", "ramesh2002@outlook.com", 420000, "Service")

let e1_tax = emp1.calculateTax(emp1.emp_sal)
let e2_tax = emp2.calculateTax(emp2.emp_sal)


console.log(emp1);
console.log(emp2);

console.log("Employee 1 Tax -> ", e1_tax);
console.log("Employee 2 Tax -> ", e2_tax);