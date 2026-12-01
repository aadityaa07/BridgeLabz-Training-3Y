// Q1 – Welcome Page Greeting (jQuery)

$(document).ready(function () {
    const quotes = [
        "Believe you can and you are halfway there.",
        "Small steps every day lead to big results.",
        "Your future is created by what you do today.",
        "Stay curious, keep learning, and keep growing.",
        "Great things take time. Keep moving forward."
    ];
    let quoteIndex = 0;

    // Display a greeting based on the visitor's local time.
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning! Welcome to our website.";
    } else if (hour < 17) {
        greeting = "Good afternoon! Welcome to our website.";
    } else {
        greeting = "Good evening! Welcome to our website.";
    }
    $("#greeting").text(greeting);

    // Change Greeting cycles through motivational quotes.
    $("#change-greeting").on("click", function () {
        $("#greeting").text(quotes[quoteIndex]);
        quoteIndex = (quoteIndex + 1) % quotes.length;
    });

    // Toggle the welcome message without removing it from the page.
    $("#toggle-message").on("click", function () {
        $("#welcome-message").toggle();
        const hidden = !$("#welcome-message").is(":visible");
        $(this).text(hidden ? "Show Welcome Message" : "Hide Welcome Message");
    });

    // Clicking (or keyboard-activating) the greeting displays an alert.
    $("#greeting").on("click keypress", function (event) {
        if (event.type === "click" || event.key === "Enter" || event.key === " ") {
            alert("You clicked the greeting. Have a wonderful day!");
        }
    });
});
