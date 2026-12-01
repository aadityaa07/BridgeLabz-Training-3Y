// Q2 – Employee Status Dashboard using XMLHttpRequest + PATCH
document.addEventListener("DOMContentLoaded", function () {
    const API_URL = "http://localhost:3002/employees";
    const employeeList = document.getElementById("employee-list");
    const message = document.getElementById("message");

    // Fetch all employee records with XMLHttpRequest.
    function loadEmployees() {
        const xhr = new XMLHttpRequest();
        xhr.open("GET", API_URL);
        xhr.responseType = "json";

        xhr.onload = function () {
            if (xhr.status >= 200 && xhr.status < 300) {
                message.textContent = "";
                employeeList.innerHTML = "";
                xhr.response.forEach(renderEmployee);
            } else {
                message.textContent = "Error loading employees. Please try again.";
            }
        };

        xhr.onerror = function () {
            message.textContent = "Network error. Is JSON Server running on port 3002?";
        };

        xhr.send();
    }

    // Create one row and its status toggle for an employee.
    function renderEmployee(employee) {
        const row = document.createElement("article");
        row.className = "employee-row";
        row.dataset.id = employee.id;

        const name = document.createElement("h3");
        name.textContent = employee.name;

        const status = document.createElement("span");
        status.className = "status " + employee.status;
        status.textContent = employee.status.toUpperCase();

        const button = document.createElement("button");
        button.type = "button";
        button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
        button.addEventListener("click", function () {
            toggleStatus(employee, row, status, button);
        });

        row.append(name, status, button);
        employeeList.appendChild(row);
    }

    // Update the UI immediately, then PATCH the selected employee record.
    // If the server rejects the request, restore the previous UI state.
    function toggleStatus(employee, row, statusElement, button) {
        const oldStatus = employee.status;
        const newStatus = oldStatus === "active" ? "inactive" : "active";

        employee.status = newStatus;
        statusElement.textContent = newStatus.toUpperCase();
        statusElement.className = "status " + newStatus;
        button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
        button.disabled = true;
        message.textContent = "Saving status...";

        const xhr = new XMLHttpRequest();
        xhr.open("PATCH", API_URL + "/" + employee.id);
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.onload = function () {
            button.disabled = false;
            if (xhr.status >= 200 && xhr.status < 300) {
                message.textContent = employee.name + " is now " + newStatus + ".";
            } else {
                revertStatus();
                message.textContent = "Could not update " + employee.name + ". Previous status restored.";
            }
        };

        xhr.onerror = function () {
            button.disabled = false;
            revertStatus();
            message.textContent = "Network error. Status change was reverted.";
        };

        xhr.send(JSON.stringify({ status: newStatus }));

        function revertStatus() {
            employee.status = oldStatus;
            statusElement.textContent = oldStatus.toUpperCase();
            statusElement.className = "status " + oldStatus;
            button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
        }
    }

    loadEmployees();
});
