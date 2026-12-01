// Q5. Ride-Sharing Application (Inheritance + Error Handling)

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null ||
            this.distance === "" || !Number.isFinite(Number(this.distance))) {
            throw new Error("Trip distance must be provided as a valid number.");
        }

        if (Number(this.distance) < 0) {
            throw new Error("Trip distance cannot be negative.");
        }

        const baseFare = 30;
        const ratePerKm = 12;
        return baseFare + Number(this.distance) * ratePerKm;
    }
}

function calculateTripFare() {
    const rider = new User("Aman", 4.8);
    const driver = new Driver("Rahul", 4.9, "Car", "UP80AB1234");
    const distance = document.getElementById("distance").value;
    const output = document.getElementById("output");

    try {
        const trip = new Trip("Agra", "Mathura", distance);
        const fare = trip.calculateFare();

        output.textContent =
            `Rider: ${rider.name} | Driver: ${driver.name} (${driver.vehicle}) | Route: ${trip.fromLocation} to ${trip.toLocation} | Fare: Rs. ${fare}`;
    } catch (error) {
        output.textContent = `Trip error: ${error.message}`;
    }
}
