// Q4 – Special Offer Banner (jQuery)

$(document).ready(function () {
    const $banners = $(".banner");
    let currentIndex = 0;

    // Hide a specific banner and show all banners again.
    $("#hide").on("click", function () {
        $("#banner1").hide();
    });
    $("#show").on("click", function () {
        $banners.show();
    });

    // Slide effects apply to all banners.
    $("#slide-up").on("click", function () {
        $banners.stop(true, true).slideUp();
    });
    $("#slide-down").on("click", function () {
        $banners.stop(true, true).slideDown();
    });

    // Fade effects apply to all banners.
    $("#fade-out").on("click", function () {
        $banners.stop(true, true).fadeOut(500);
    });
    $("#fade-in").on("click", function () {
        $banners.stop(true, true).fadeIn(500);
    });

    // Automatic carousel: fade out the current banner, then fade in the next.
    // It runs every 5 seconds and cycles through all five banners.
    $banners.hide().eq(0).show();

    setInterval(function () {
        const $current = $banners.eq(currentIndex);
        currentIndex = (currentIndex + 1) % $banners.length;
        const $next = $banners.eq(currentIndex);

        $current.stop(true, true).fadeOut(400, function () {
            $next.stop(true, true).fadeIn(400);
        });
    }, 5000);
});
