// Q2. Online Food Ordering (map + reduce + Error Handling)

const menu = [
    { name: "Pizza", price: 250 },
    { name: "Burger", price: 120 },
    { name: "Pasta", price: 180 },
    { name: "Sandwich", price: 100 }
];

function calculateBill(orderItems) {
    // map() gets the price of each ordered item.
    const prices = orderItems.map(itemName => {
        const item = menu.find(menuItem =>
            menuItem.name.toLowerCase() === itemName.trim().toLowerCase()
        );

        if (!item) {
            throw new Error(`"${itemName.trim()}" is not available on the menu.`);
        }

        return item.price;
    });

    // reduce() adds all prices to calculate the bill.
    return prices.reduce((sum, price) => sum + price, 0);
}

function showBill() {
    const input = document.getElementById("orderItems").value;
    const orderItems = input.split(",").map(item => item.trim()).filter(item => item !== "");
    const output = document.getElementById("output");

    try {
        const total = calculateBill(orderItems);
        output.textContent = `Total bill: Rs. ${total}`;
    } catch (error) {
        output.textContent = `Order failed: ${error.message}`;
    }
}
