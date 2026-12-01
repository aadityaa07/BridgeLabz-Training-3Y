// Q1 – Real-Time Live Search using jQuery AJAX
$(document).ready(function () {
    const API_URL = "http://localhost:3001/products";
    let requestTimer;

    // Load all products initially. As the user types, send GET /products?q=value.
    function searchProducts(searchText) {
        $("#loading").prop("hidden", false);
        $("#message").text("");

        $.ajax({
            url: API_URL,
            method: "GET",
            data: { q: searchText }, // jQuery encodes this as the ?q=value query parameter.
            dataType: "json"
        })
        .done(function (products) {
            const $results = $("#results");
            $results.empty();

            if (products.length === 0) {
                $("#message").text("No products found");
                return;
            }

            // Build a product card for each record returned by this question's db.json.
            products.forEach(function (product) {
                const $card = $("<article>").addClass("product-card");
                $("<img>")
                    .attr("src", product.image)
                    .attr("alt", product.name)
                    .appendTo($card);
                $("<h3>").text(product.name).appendTo($card);
                $("<p>").text("Price: ₹" + product.price).appendTo($card);
                $results.append($card);
            });
        })
        .fail(function () {
            $("#message").text("Could not load products. Check that JSON Server is running on port 3001.");
        })
        .always(function () {
            $("#loading").prop("hidden", true);
        });
    }

    // A short debounce prevents sending a request for every keystroke immediately.
    $("#search").on("input", function () {
        clearTimeout(requestTimer);
        const searchText = $(this).val().trim();
        requestTimer = setTimeout(function () {
            searchProducts(searchText);
        }, 250);
    });

    searchProducts("");
});
