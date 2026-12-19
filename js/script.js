
// LOAD SERVICES FROM MOCK API
async function loadServices() {
    const serviceList = document.getElementById("service-list");
    const serviceDropdown = document.getElementById("selected-service");

    serviceList.textContent = "Loading services...";
    serviceDropdown.innerHTML =
        '<option value="">Loading services...</option>';

    try {
        const response = await fetch("http://127.0.0.1:5000/api/services");

        if (!response.ok) {
            throw new Error("Unable to fetch services");
        }

        const services = await response.json();

        serviceList.innerHTML = "";
        serviceDropdown.innerHTML =
            '<option value="">Choose a service</option>';

        if (services.length === 0) {
            serviceList.textContent = "No services available.";
            return;
        }

        services.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";

            const heading = document.createElement("h3");
            heading.textContent = service.name;

            const duration = document.createElement("p");
            duration.textContent =
                "Duration: " + service.duration_min + " minutes";

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + service.price;

            const slot = document.createElement("p");
            slot.textContent =
                "Available Slot: " + service.available_slot;

            card.append(heading, duration, price, slot);
            serviceList.appendChild(card);

            const option = document.createElement("option");
            option.value = service.name;
            option.textContent = service.name;
            serviceDropdown.appendChild(option);
        });

    } catch (error) {
        serviceList.textContent =
            "Unable to load services. Please try again.";
        console.error(error);
    }
}

// BOOKING FORM - MOCK API
const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const message = document.getElementById("booking-message");

    const customerName =
        document.getElementById("customer-name").value.trim();

    const selectedService =
        document.getElementById("selected-service").value;

    const bookingDate =
        document.getElementById("booking-date").value;

    const bookingSlot =
        document.getElementById("booking-slot").value.trim();

    if (!customerName || !selectedService ||
        !bookingDate || !bookingSlot) {
        alert("Please fill all the fields!");
        return;
    }

    const today = new Date().toISOString().split("T")[0];

    if (bookingDate < today) {
        alert("Please select today or a future date!");
        return;
    }

    const booking = {
        name: customerName,
        service: selectedService,
        date: bookingDate,
        slot: bookingSlot
    };

    message.textContent = "Submitting booking...";

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/bookings",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(booking)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Booking failed");
        }

        message.textContent = result.message;
        let bookings = JSON.parse(
            localStorage.getItem("bookings") || "[]"
        );

        bookings.push(result.booking);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        bookingForm.reset();

        displayBookings();

    } catch (error) {
        message.textContent =
            "Unable to submit booking. Please try again.";
        console.error(error);
    }
});

// DISPLAY MY BOOKINGS
function displayBookings() {
    const bookingList = document.getElementById("booking-list");

    const bookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
    );

    bookingList.innerHTML = "";

    if (bookings.length === 0) {
        bookingList.textContent = "No bookings yet.";
        return;
    }

    bookings.forEach((booking, index) => {
        const card = document.createElement("div");
        card.className = "service-card";

        const heading = document.createElement("h3");
        heading.textContent = "Booking " + (index + 1);

        const name = document.createElement("p");
        name.textContent = "Name: " + booking.name;

        const service = document.createElement("p");
        service.textContent = "Service: " + booking.service;

        const date = document.createElement("p");
        date.textContent = "Date: " + booking.date;

        const slot = document.createElement("p");
        slot.textContent = "Slot: " + booking.slot;

        card.append(heading, name, service, date, slot);
        bookingList.appendChild(card);
    });
}
displayBookings();
loadServices();
