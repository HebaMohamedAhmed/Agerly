const booking = JSON.parse(sessionStorage.getItem("currentBooking") || "null");
const message = document.getElementById("message");
const payButton = document.getElementById("payButton");

if (!booking) {
    message.textContent = "No booking found. Please book a car first.";
    payButton.disabled = true;
} else {
    document.getElementById("carName").textContent = booking.carName;
    document.getElementById("pickupDate").textContent = booking.pickupDate;
    document.getElementById("returnDate").textContent = booking.returnDate;
    document.getElementById("rentalDays").textContent = booking.rentalDays;
    document.getElementById("totalPrice").textContent = booking.totalPrice;
}

payButton.addEventListener("click", function () {
    if (!booking) return;
    const selected = document.querySelector('input[name="payment"]:checked');
    if (!selected) {
        message.textContent = "Please select a payment method.";
        return;
    }
    if (selected.value === "Credit/Debit Card") {
        message.textContent = "Card payment requires secure payment gateway integration. No card details are collected.";
        return;
    }

    booking.paymentMethod = selected.value;
    booking.status = "Confirmed";
    booking.confirmedAt = Date.now();
    sessionStorage.setItem("currentBooking", JSON.stringify(booking));
    message.textContent = "Booking confirmed successfully! You can cancel it within one hour from confirmation.";
    payButton.textContent = "Back to Home";
    payButton.onclick = function () {
        window.location.href = "../Index/index.html";
    };
});
