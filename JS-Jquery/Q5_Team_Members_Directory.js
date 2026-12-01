// Q5 – Team Members Directory (jQuery)

$(document).ready(function () {
    $(".contact").hide();

    // Clicking a manager highlights only the direct reports inside that manager's reports container.
    $(".manager-button").on("click", function () {
        const $manager = $(this).closest(".manager");
        $manager.find(".reports > .member").toggleClass("direct-report-highlight");
    });

    // .next() selects the contact paragraph immediately after the hovered member heading.
    // For nested employee cards, the contact paragraph is the next sibling of the heading.
    $(".member").each(function () {
        const $member = $(this);
        const $heading = $member.children("h3, h4").first();

        $heading.hover(
            function () { $(this).next(".contact").stop(true, true).slideDown(120); },
            function () { $(this).next(".contact").stop(true, true).slideUp(120); }
        );
    });

    // Clicking a department title uses .children() to style all member cards
    // that are direct children of the department's team container.
    $(".department-title").on("click", function () {
        const $department = $(this).parent(".department");
        $department.children(".team").children(".member").toggleClass("department-highlight");
        // Also color nested members in the selected department.
        $department.find(".reports > .member").toggleClass("department-highlight");
    });

    // Choose one employee at random and highlight their sibling employees.
    $("#random-employee").on("click", function () {
        const $employees = $(".employee");
        $(".employee").removeClass("sibling-highlight");

        const randomIndex = Math.floor(Math.random() * $employees.length);
        const $chosen = $employees.eq(randomIndex);
        $chosen.addClass("sibling-highlight");
        $chosen.siblings(".employee").addClass("sibling-highlight");

        $("#directory-status").text("Randomly selected: " + $chosen.find("h4, h3").first().text());
    });

    // .parent() finds each team wrapper; .find() selects every report within it.
    // Collapse hides report cards, while expand shows them again.
    $("#collapse-team").on("click", function () {
        $(".manager").each(function () {
            $(this).parent(".team").find(".reports").slideUp();
        });
    });

    $("#expand-team").on("click", function () {
        $(".manager").each(function () {
            $(this).parent(".team").find(".reports").slideDown();
        });
    });
});
