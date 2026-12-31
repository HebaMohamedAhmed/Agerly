

const params = new URLSearchParams(window.location.search);

const carName = params.get("car");
const carPrice = Number(params.get("price"));
const carId = params.get("id");

const carNameInput = document.getElementById("carName");
const priceInput = document.getElementById("pricePerDay");
const pickupInput = document.getElementById("pickupDate");
const returnInput = document.getElementById("returnDate");

const today = new Date();
const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

pickupInput.min = todayString;
returnInput.min = todayString;

carNameInput.value = carName || "";
priceInput.value = carPrice > 0 ? carPrice : "";

function calculateTotal() {

    const pickup = pickupInput.value;
    const returnDate = returnInput.value;
    const price = Number(priceInput.value);

    if (!pickup || !returnDate) {
        document.getElementById("rentalDays").textContent = "0";
        document.getElementById("totalPrice").textContent = "0";
        return;
    }

    const start = new Date(pickup + "T00:00:00");
    const end = new Date(returnDate + "T00:00:00");

    const days = Math.round((end - start) / 86400000);

    if (days <= 0) {
        document.getElementById("rentalDays").textContent = "0";
        document.getElementById("totalPrice").textContent = "0";
        return;
    }

    document.getElementById("rentalDays").textContent = days;
    document.getElementById("totalPrice").textContent = days * price;
}

pickupInput.addEventListener("change", function() {
    returnInput.min = pickupInput.value;
    calculateTotal();
});

returnInput.addEventListener("change", calculateTotal);

if (!carName || !(carPrice > 0)) {
    document.getElementById("message").textContent =
        "No car was selected. Please return to the car list and choose an available car.";
    document.getElementById("confirmBooking").disabled = true;
}
document.getElementById("confirmBooking").addEventListener("click", function() {

    const pickup = pickupInput.value;
    const returnDate = returnInput.value;
    const price = Number(priceInput.value);

    const message = document.getElementById("message");

    if (!pickup || !returnDate) {
        message.textContent = "Please select pickup and return dates.";
        return;
    }

    if (pickup < todayString) {
        message.textContent = "Pickup date cannot be in the past.";
        return;
    }

    const start = new Date(pickup + "T00:00:00");
    const end = new Date(returnDate + "T00:00:00");

    const days = Math.round((end - start) / 86400000);

    if (days <= 0) {
        message.textContent = "Return date must be after pickup date.";
        return;
    }

    const booking = {
        id: carId || Date.now().toString(),
        carName: carNameInput.value,
        pickupDate: pickup,
        returnDate: returnDate,
        rentalDays: days,
        pricePerDay: price,
        totalPrice: days * price,
        paymentMethod: "",
        status: "Pending Payment"
    };

    sessionStorage.setItem("currentBooking", JSON.stringify(booking));

    window.location.href = "../Payment/Payment.html";
});
