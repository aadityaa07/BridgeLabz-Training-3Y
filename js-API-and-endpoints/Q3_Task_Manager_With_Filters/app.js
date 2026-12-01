// Q3 – Task Manager using jQuery AJAX and query parameters
$(document).ready(function () {
    const API_URL = "http://localhost:3003/tasks";

    // Reload the task list using query parameters for the selected filter.
    function loadTasks() {
        const selectedFilter = $("#filter").val();
        let queryParams = {};

        if (selectedFilter === "completed") {
            queryParams.completed = true;
        } else if (selectedFilter !== "all") {
            queryParams.priority = selectedFilter;
        }

        $("#message").text("Loading tasks...");

        $.ajax({
            url: API_URL,
            method: "GET",
            data: queryParams, // Produces ?priority=High or ?completed=true.
            dataType: "json"
        })
        .done(function (tasks) {
            const $list = $("#task-list");
            $list.empty();

            if (tasks.length === 0) {
                $("#message").text("No tasks found for this filter.");
                return;
            }

            $("#message").text(tasks.length + " task(s) found.");

            tasks.forEach(function (task) {
                const $item = $("<li>").addClass("task-item");
                const $checkbox = $("<input>", {
                    type: "checkbox",
                    class: "task-checkbox",
                    checked: task.completed
                });

                // Checkbox PATCH updates only the completed field for this task.
                $checkbox.on("change", function () {
                    updateTaskStatus(task, $item, $checkbox);
                });

                const $title = $("<span>").text(task.title);
                if (task.completed) {
                    $title.addClass("completed-task");
                }

                const $priority = $("<small>").text("Priority: " + task.priority);
                $item.append($checkbox, $title, $priority);
                $list.append($item);
            });
        })
        .fail(function () {
            $("#message").text("Could not load tasks. Check JSON Server on port 3003.");
        });
    }

    // PATCH the task's completed value; revert the checkbox if the request fails.
    function updateTaskStatus(task, $item, $checkbox) {
        const oldValue = task.completed;
        const newValue = $checkbox.is(":checked");

        task.completed = newValue;
        $item.find("span").toggleClass("completed-task", newValue);
        $("#message").text("Saving task...");

        $.ajax({
            url: API_URL + "/" + task.id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: newValue }),
            dataType: "json"
        })
        .done(function () {
            $("#message").text("Task status updated.");
        })
        .fail(function () {
            task.completed = oldValue;
            $checkbox.prop("checked", oldValue);
            $item.find("span").toggleClass("completed-task", oldValue);
            $("#message").text("Update failed. The previous task status was restored.");
        });
    }

    // Changing the dropdown reloads records from the same /tasks endpoint.
    $("#filter").on("change", loadTasks);
    loadTasks();
});
