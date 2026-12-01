// Q1. Student Result Processing (reduce + Classes)

class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        const total = this.marks.reduce((sum, mark) => sum + mark, 0);
        return total / this.marks.length;
    }

    getGrade() {
        const average = this.calculateAverage();

        if (average >= 90) return "A";
        else if (average >= 75) return "B";
        else if (average >= 50) return "C";
        else return "F";
    }
}

function processResults() {
    const students = [
        new Student("Aman", [90, 85, 95, 88]),
        new Student("Riya", [78, 82, 74, 80]),
        new Student("Karan", [40, 55, 45, 48])
    ];

    const output = document.getElementById("output");
    output.innerHTML = "";

    students.forEach(student => {
        const result = document.createElement("p");
        result.textContent =
            `Name: ${student.name} | Average: ${student.calculateAverage().toFixed(2)} | Grade: ${student.getGrade()}`;
        output.appendChild(result);
    });
}
