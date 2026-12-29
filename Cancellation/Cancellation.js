const booking = JSON.parse(sessionStorage.getItem("currentBooking") || "null");
const cancelButton = document.getElementById("cancelButton");
const message = document.getElementById("message");
const ONE_HOUR = 60 * 60 * 1000;

if (!booking) {
    message.textContent = "No booking found. Please make a booking first.";
    cancelButton.disabled = true;
} else {
    document.getElementById("carName").textContent = booking.carName || "-";
    document.getElementById("pickupDate").textContent = booking.pickupDate || "-";
    document.getElementById("returnDate").textContent = booking.returnDate || "-";
    document.getElementById("totalPrice").textContent = booking.totalPrice ?? "0";
    updateCancellationStatus();
}

function updateCancellationStatus() {
    if (!booking) return;
    const statusElement = document.getElementById("status");
    statusElement.textContent = booking.status || "Pending";

    if (booking.status === "Cancellation Requested") {
        cancelButton.disabled = true;
        message.textContent = "Your cancellation request has already been submitted.";
        return;
    }
    if (booking.status !== "Confirmed" || !booking.confirmedAt) {
        cancelButton.disabled = true;
        message.textContent = "Cancellation is available after your booking is confirmed.";
        return;
    }
    const remaining = ONE_HOUR - (Date.now() - booking.confirmedAt);
    if (remaining <= 0) {
        cancelButton.disabled = true;
        message.textContent = "The one-hour cancellation period has expired.";
    } else {
        const minutes = Math.ceil(remaining / 60000);
        message.textContent = `You can cancel this booking within one hour of confirmation. Time remaining: about ${minutes} minute(s).`;
        cancelButton.disabled = false;
    }
}

cancelButton.addEventListener("click", function () {
    if (!booking) return;
    const remaining = ONE_HOUR - (Date.now() - (booking.confirmedAt || 0));
    if (booking.status !== "Confirmed" || remaining <= 0) {
        updateCancellationStatus();
        return;
    }
    if (confirm("Are you sure you want to cancel this booking?")) {
        booking.status = "Cancellation Requested";
        booking.cancelledAt = Date.now();
        sessionStorage.setItem("currentBooking", JSON.stringify(booking));
        document.getElementById("status").textContent = booking.status;
        message.textContent = "Your cancellation request has been saved.";
        cancelButton.disabled = true;
    }
});
