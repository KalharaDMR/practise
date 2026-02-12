class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    checkPass() {
        if (this.marks >= 50) {
            console.log(this.name + " passed");
        } else {
            console.log(this.name + " failed");
        }
    }
}

const s1 = new Student("Ramesh", 75);
s1.checkPass();
