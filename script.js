
// =========================
// CAR FILTER SYSTEM
// =========================

// Get all car cards
const carCards = document.querySelectorAll(".car-card");

// Get filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Get cars counter
const carsCount = document.getElementById("carsCount");

// Get empty message
const emptyMessage = document.getElementById("emptyMessage");

// Get cars grid
const carsGrid = document.getElementById("carsGrid");

// Get all available cars
const totalCars = carCards.length;

// Correct the hero statistics label
const heroStatLabel = document.querySelector(".hero-stats span");

if (heroStatLabel) {
    heroStatLabel.textContent = "Cars in Collection";
}

// Update total cars in the hero section
const heroStatNumber = document.querySelector(".hero-stats strong");

if (heroStatNumber) {
    heroStatNumber.textContent = totalCars + "+";
}

// =========================
// FILTER FUNCTION
// =========================

function filterCars(filterValue) {

    let visibleCars = 0;

    carCards.forEach(function(car) {

        const carStatus = car.dataset.status;

        if (
            filterValue === "all" ||
            carStatus === filterValue
        ) {
            car.style.display = "block";
            visibleCars++;
        } else {
            car.style.display = "none";
        }

    });

    // Update cars counter
    carsCount.textContent =
        "Showing " + visibleCars + " of " + totalCars + " cars";

    // Show message if no cars found
    if (visibleCars === 0) {
        emptyMessage.hidden = false;
        carsGrid.style.display = "none";
    } else {
        emptyMessage.hidden = true;
        carsGrid.style.display = "grid";
    }

}

// =========================
// FILTER BUTTONS
// =========================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons
        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Get selected filter
        const selectedFilter = button.dataset.filter;

        // Filter cars
        filterCars(selectedFilter);

    });

});

// =========================
// INITIAL DISPLAY
// =========================

filterCars("all");

