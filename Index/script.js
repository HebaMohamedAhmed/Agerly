// DriveNow - Index page: filters and navigation to Car Details
const carCards = document.querySelectorAll(".car-card");
const filterButtons = document.querySelectorAll(".filter-btn");
const carsCount = document.getElementById("carsCount");
const emptyMessage = document.getElementById("emptyMessage");
const carsGrid = document.getElementById("carsGrid");
const totalCars = carCards.length;
const heroStatLabel = document.querySelector(".hero-stats span");
const heroStatNumber = document.querySelector(".hero-stats strong");
if (heroStatLabel) heroStatLabel.textContent = "Cars in Collection";
if (heroStatNumber) heroStatNumber.textContent = totalCars + "+";

carCards.forEach((card, index) => {
    const rentButton = card.querySelector(".rent-btn");
    if (rentButton && !rentButton.disabled) {
        rentButton.addEventListener("click", () => {
            window.location.href = "../CarDetails_/car-details.html?id=" + (index + 1);
        });
    }
});
function filterCars(filterValue) {
    let visibleCars = 0;
    carCards.forEach(card => {
        const show = filterValue === "all" || card.dataset.status === filterValue;
        card.style.display = show ? "block" : "none";
        if (show) visibleCars++;
    });
    if (carsCount) carsCount.textContent = `Showing ${visibleCars} of ${totalCars} cars`;
    if (emptyMessage) emptyMessage.hidden = visibleCars !== 0;
    if (carsGrid) carsGrid.style.display = visibleCars ? "grid" : "none";
}
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        filterCars(button.dataset.filter);
    });
});
filterCars("all");


// Show the saved booking status in the Home page's My Booking section.
const homeBookingStatus = document.getElementById("homeBookingStatus");
const savedHomeBooking = JSON.parse(sessionStorage.getItem("currentBooking") || "null");
if (homeBookingStatus && savedHomeBooking) {
    homeBookingStatus.textContent = `Booking: ${savedHomeBooking.carName} | Status: ${savedHomeBooking.status || "Pending"}`;
}
