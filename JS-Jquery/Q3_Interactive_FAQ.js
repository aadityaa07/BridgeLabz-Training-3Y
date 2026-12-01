// Q3 – Interactive FAQ (jQuery)

$(document).ready(function () {
    // Start with answers hidden to keep the FAQ compact.
    $(".answer").hide();

    // Click or keyboard activation toggles only the matching answer.
    $(".question").on("click", function () {
        $(this).next(".answer").stop(true, true).slideToggle();
    }).on("keypress", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            $(this).next(".answer").stop(true, true).slideToggle();
        }
    });

    // Hover changes the question's appearance; leaving restores its style.
    $(".question").hover(
        function () { $(this).addClass("question-hover"); },
        function () { $(this).removeClass("question-hover"); }
    );

    // Double-click any question collapses every answer.
    $(".question").on("dblclick", function () {
        $(".answer").stop(true, true).slideUp();
    });

    // Focus on a follow-up input highlights its parent question.
    $(".answer input").on("focus", function () {
        $(this).closest(".faq-item").children(".question").addClass("question-focused");
    });

    // Blur removes the highlight from the parent question.
    $(".answer input").on("blur", function () {
        $(this).closest(".faq-item").children(".question").removeClass("question-focused");
    });
});
