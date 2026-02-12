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

function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log("Counter:", count);
    };
}

function simulateAsyncOperation(callback) {
    console.log("Processing...");
    setTimeout(() => {
        console.log("Operation Complete");
        callback();
    }, 2000);
}

function checkResult(marks) {
    return new Promise((resolve, reject) => {
        if (marks >= 50) {
            resolve("Student Passed");
        } else {
            reject("Student Failed");
        }
    });
}

checkResult(80)
    .then(result => console.log(result))
    .catch(error => console.log(error));


simulateAsyncOperation(() => {
    console.log("Callback executed");
});


const counter = createCounter();
counter();
counter();


const s1 = new Student("Ramesh", 75);
s1.checkPass();
