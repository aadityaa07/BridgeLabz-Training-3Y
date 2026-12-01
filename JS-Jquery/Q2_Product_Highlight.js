// Q2 – Product Highlight (jQuery)

$(document).ready(function () {
    // Attribute selector styles products that have a non-zero discount.
    $('.product[data-discount!="0"]').addClass("discounted");

    // Click a product card to highlight it; remove highlight from other cards.
    $(".product").on("click", function (event) {
        // Ignore clicks on the Favorite button so its action remains separate.
        if ($(event.target).closest(".favorite").length) return;

        $(".product").removeClass("active-product");
        $(this).addClass("active-product");

        // Read the data attribute to warn when an item is out of stock.
        if ($(this).data("stock") === "out") {
            alert($(this).find("h2").text() + " is currently out of stock.");
        }
    });

    // Hover reveals extra details; mouseleave hides them again.
    $(".product").hover(
        function () { $(this).find(".details").stop(true, true).slideDown(150); },
        function () { $(this).find(".details").stop(true, true).slideUp(150); }
    );

    // Toggle the selected class on the Favorite button.
    $(".favorite").on("click", function () {
        $(this).toggleClass("selected");
        $(this).text($(this).hasClass("selected") ? "♥ Favorited" : "♡ Favorite");
    });
});
