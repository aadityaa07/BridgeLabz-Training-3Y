// Q4. Employee Inheritance and Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} is doing general employee work.`;
    }
}

class Manager extends Employee {
    constructor(name, department) {
        super(name, department);
    }

    // Overrides the work() method of Employee.
    work() {
        return `${this.name} is managing the ${this.department} department.`;
    }
}

function showWork() {
    const employee1 = new Employee("Aman", "IT");
    const manager1 = new Manager("Riya", "Sales");

    // Same method call, but behavior depends on the object's class.
    const team = [employee1, manager1];
    const output = document.getElementById("output");
    output.innerHTML = "";

    team.forEach(person => {
        const result = document.createElement("p");
        result.textContent = `Department: ${person.department} | ${person.work()}`;
        output.appendChild(result);
    });
}
