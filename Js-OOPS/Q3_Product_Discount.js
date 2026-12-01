// Q3. Product Discount System (Constructor Function + Prototype)

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// A prototype method is shared by all Product objects.
Product.prototype.applyDiscount = function(percent) {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount must be between 0 and 100.");
    }

    return this.price - (this.price * percent / 100);
};

function applyProductDiscounts() {
    const products = [
        { product: new Product("Laptop", 50000), discount: 10 },
        { product: new Product("Headphones", 2000), discount: 20 },
        { product: new Product("Keyboard", 1500), discount: 15 }
    ];

    const output = document.getElementById("output");
    output.innerHTML = "";

    products.forEach(item => {
        const result = document.createElement("p");
        result.textContent =
            `${item.product.name}: Original price Rs. ${item.product.price}, after ${item.discount}% discount: Rs. ${item.product.applyDiscount(item.discount)}`;
        output.appendChild(result);
    });

    const explanation = document.createElement("p");
    explanation.textContent =
        "Abstraction: We only call applyDiscount(percent). The method hides the discount calculation details.";
    output.appendChild(explanation);
}
