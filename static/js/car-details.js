// ==============================
// DRIVENOW - CAR DETAILS SYSTEM
// ==============================

// Car information
// Year and mileage are sample project data.

const cars = [
    {
        id: 1,
        brand: "BMW",
        model: "5 Series",
        image: "bmw.jpg",
        year: 2023,
        mileage: "18,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Black",
        price: 120,
        status: "available"
    },
    {
        id: 2,
        brand: "Mercedes-Benz",
        model: "C-Class",
        image: "mercedes.jpg",
        year: 2023,
        mileage: "15,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "white",
        price: 130,
        status: "available"
    },
    {
        id: 3,
        brand: "Audi",
        model: "A6",
        image: "audi.jpg",
        year: 2022,
        mileage: "22,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Black",
        price: 115,
        status: "unavailable"
    },
    {
        id: 4,
        brand: "Toyota",
        model: "Camry",
        image: "toyota.jpg",
        year: 2023,
        mileage: "20,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "White",
        price: 75,
        status: "available"
    },
    {
        id: 5,
        brand: "Hyundai",
        model: "Elantra",
        image: "hyundai.jpg",
        year: 2022,
        mileage: "25,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "silver",
        price: 60,
        status: "available"
    },
    {
        id: 6,
        brand: "Kia",
        model: "Sportage",
        image: "kia.jpg",
        year: 2023,
        mileage: "19,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "beige",
        price: 85,
        status: "unavailable"
    },
    {
        id: 7,
        brand: "Nissan",
        model: "Sunny",
        image: "nissan.jpg",
        year: 2022,
        mileage: "30,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Blue",
        price: 45,
        status: "available"
    },
    {
        id: 8,
        brand: "Jeep",
        model: "Wrangler",
        image: "jeep.jpg",
        year: 2023,
        mileage: "16,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Black",
        price: 140,
        status: "available"
    },
    {
        id: 9,
        brand: "Range Rover",
        model: "Sport",
        image: "range-rover.jpg",
        year: 2023,
        mileage: "12,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "White",
        price: 180,
        status: "unavailable"
    },
    {
        id: 10,
        brand: "Porsche",
        model: "911",
        image: "porsche.jpg",
        year: 2023,
        mileage: "8,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 2,
        color: "Yellow",
        price: 250,
        status: "available"
    },
    {
        id: 11,
        brand: "Tesla",
        model: "Model 3",
        image: "tesla.jpg",
        year: 2023,
        mileage: "14,000 km",
        transmission: "Automatic",
        fuel: "Electric",
        seats: 5,
        color: "White",
        price: 110,
        status: "available"
    },
    {
        id: 12,
        brand: "Volkswagen",
        model: "Golf",
        image: "volkswagen.jpg",
        year: 2022,
        mileage: "21,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Black",
        price: 65,
        status: "available"
    },
    {
        id: 13,
        brand: "Honda",
        model: "Civic",
        image: "honda.jpg",
        year: 2022,
        mileage: "24,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Grey",
        price: 70,
        status: "unavailable"
    },
    {
        id: 14,
        brand: "Mazda",
        model: "CX-5",
        image: "mazda.jpg",
        year: 2023,
        mileage: "17,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Red",
        price: 90,
        status: "available"
    },
    {
        id: 15,
        brand: "Ford",
        model: "Mustang",
        image: "ford.jpg",
        year: 2023,
        mileage: "10,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 4,
        color: "Black",
        price: 160,
        status: "available"
    },
    {
        id: 16,
        brand: "Chevrolet",
        model: "Camaro",
        image: "chevrolet.jpg",
        year: 2022,
        mileage: "13,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 4,
        color: "Blue",
        price: 150,
        status: "unavailable"
    },
    {
        id: 17,
        brand: "Lexus",
        model: "ES",
        image: "lexus.jpg",
        year: 2023,
        mileage: "11,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "silver",
        price: 125,
        status: "available"
    },
    {
        id: 18,
        brand: "Skoda",
        model: "Octavia",
        image: "skoda.jpg",
        year: 2022,
        mileage: "23,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "Grey",
        price: 68,
        status: "available"
    },
    {
        id: 19,
        brand: "Mitsubishi",
        model: "Outlander",
        image: "mitsubishi.jpg",
        year: 2023,
        mileage: "19,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 7,
        color: "black",
        price: 88,
        status: "available"
    },
    {
        id: 20,
        brand: "Volvo",
        model: "XC60",
        image: "volvo.jpg",
        year: 2023,
        mileage: "9,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "white",
        price: 135,
        status: "unavailable"
    },
    {
        id: 21,
        brand: "Peugeot",
        model: "3008",
        image: "peugeot.jpg",
        year: 2022,
        mileage: "26,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "red",
        price: 82,
        status: "available"
    },
    {
        id: 22,
        brand: "Suzuki",
        model: "Swift",
        image: "suzuki.jpg",
        year: 2022,
        mileage: "28,000 km",
        transmission: "Automatic",
        fuel: "Petrol",
        seats: 5,
        color: "navy blue",
        price: 50,
        status: "unavailable"
    }
];


// ==============================
// GET HTML ELEMENTS
// ==============================

const carsGrid = document.getElementById("carsGrid");
const carsCount = document.getElementById("carsCount");
const filterButtons = document.querySelectorAll(".filter-btn");
const detailsSection = document.getElementById("carDetails");


// ==============================
// DISPLAY CARDS
// ==============================

function displayCars(filter = "all") {

    carsGrid.innerHTML = "";

    const filteredCars = cars.filter(function(car) {

        return filter === "all" || car.status === filter;

    });

    carsCount.textContent =
        "Showing " + filteredCars.length + " of " + cars.length + " cars";

    filteredCars.forEach(function(car) {

        const card = document.createElement("div");

        card.className = "car-card";

        card.innerHTML = `
            <img
                class="car-image"
                src="../images/${car.image}"
                alt="${car.brand} ${car.model}"
                onerror="this.style.display='none'"
            >

            <div class="car-info">

                <div class="car-top">

                    <h3>${car.brand} ${car.model}</h3>

                    <span class="status ${car.status}">
                        ${car.status === "available" ? "Available" : "Not Available"}
                    </span>

                </div>

                <p>Year: ${car.year}</p>

                <p>Mileage: ${car.mileage}</p>

                <p class="car-price">
                    $${car.price}
                    <small>/ day</small>
                </p>

                <button class="view-btn" data-id="${car.id}">
                    View Details
                </button>

            </div>
        `;

        carsGrid.appendChild(card);

    });

}


// ==============================
// SHOW CAR DETAILS
// ==============================

function showCarDetails(carId) {

    const car = cars.find(function(item) {
        return item.id === Number(carId);
    });

    if (!car) {
        return;
    }

    detailsSection.innerHTML = `

        <div class="details-heading">

            <h2>Car Specifications</h2>

            <button class="close-btn" id="closeDetails">
                Close ×
            </button>

        </div>

        <div class="details-layout">

            <div>

                <img
                    class="details-image"
                    src="../images/${car.image}"
                    alt="${car.brand} ${car.model}"
                    onerror="this.style.display='none'"
                >

            </div>

            <div class="details-content">

                <h3>${car.brand} ${car.model}</h3>

                <p class="details-description">
                    Explore the specifications and rental information
                    of this ${car.brand} ${car.model}.
                </p>

                <div class="specs-grid">

                    <div class="spec-item">
                        <span>Brand</span>
                        <strong>${car.brand}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Model</span>
                        <strong>${car.model}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Year</span>
                        <strong>${car.year}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Mileage</span>
                        <strong>${car.mileage}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Transmission</span>
                        <strong>${car.transmission}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Fuel Type</span>
                        <strong>${car.fuel}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Seats</span>
                        <strong>${car.seats}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Color</span>
                        <strong>${car.color}</strong>
                    </div>

                    <div class="spec-item">
                        <span>Availability</span>
                        <strong>
                            ${car.status === "available" ? "Available" : "Not Available"}
                        </strong>
                    </div>

                </div>

                <p class="details-price">
                    $${car.price}
                    <small>/ day</small>
                </p>

                <div class="booking-note ${car.status === "unavailable" ? "unavailable-note" : ""}">
                    ${
                        car.status === "available"
                        ? "This car is currently available. This is a demo project; no real booking will be made."
                        : "Sorry, this car is currently not available for rental."
                    }
                </div>

            </div>

        </div>

    `;

    detailsSection.hidden = false;

    // Update the URL with the selected car ID
    const newUrl = window.location.pathname + "?id=" + car.id;

    window.history.replaceState({}, "", newUrl);

    // Scroll to details
    detailsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// ==============================
// VIEW DETAILS BUTTONS
// ==============================

carsGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".view-btn");

    if (!button) {
        return;
    }

    const carId = button.dataset.id;

    showCarDetails(carId);

});


// ==============================
// CLOSE DETAILS
// ==============================

detailsSection.addEventListener("click", function(event) {

    if (event.target.id === "closeDetails") {

        detailsSection.hidden = true;

        detailsSection.innerHTML = "";

        window.history.replaceState(
            {},
            "",
            window.location.pathname
        );

    }

});


// ==============================
// FILTER BUTTONS
// ==============================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        displayCars(selectedFilter);

        // Hide details when changing filters
        detailsSection.hidden = true;
        detailsSection.innerHTML = "";

        window.history.replaceState(
            {},
            "",
            window.location.pathname
        );

    });

});


// ==============================
// INITIALIZE PAGE
// ==============================

displayCars("all");

// If the page opens with ?id=..., show that car's details
const urlParams = new URLSearchParams(window.location.search);
const selectedCarId = urlParams.get("id");

if (selectedCarId) {

    showCarDetails(selectedCarId);

}