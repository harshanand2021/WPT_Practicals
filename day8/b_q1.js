class Person{

    constructor(name, age)
    {
        this.name = name
        this.age = age
    }

    greet() {
        return `Hello ${this.name}`
    }
}

class Student extends Person{

    constructor(name, age, sub) {
        super()
        this.sub = sub
    }

    study() {
        name = Person.prototype
        return `${name} is studying subject -> ${this.sub}`
    }
}

let p1 = new Person("Ramu", 22)
let p2 = new Person("Amar", 25)

let greetMessage1 = p1.greet()

console.log(greetMessage1);
console.log(p2.greet());

let s1 = new Student("Ajay", 22, "Java")

console.log(s1.study());