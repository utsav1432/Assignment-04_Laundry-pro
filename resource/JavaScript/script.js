// Initialize EmailJS
(function () {
    emailjs.init("3HwbgHWn2kLSh9mml");
})();

let cart = [];
let total = 0;

function toggleService(name, price, btn) {
    const index = cart.findIndex(item => item.name === name);

    if (index === -1) {
        // Add
        cart.push({ name, price });
        total += price;
        btn.textContent = "Remove";
        btn.classList.remove("btn-success");
        btn.classList.add("btn-danger");
    } else {
        // Remove
        total -= cart[index].price;
        cart.splice(index, 1);
        btn.textContent = "Add Items";
        btn.classList.remove("btn-danger");
        btn.classList.add("btn-success");
    }

    updateCart();
}

function updateCart() {
    const addedItemsDiv = document.getElementById('added-items');
    const totalSpan = document.getElementById('total');

    if (cart.length === 0) {
        addedItemsDiv.innerHTML = '<p>No items added yet</p>';
    } else {
        addedItemsDiv.innerHTML = cart.map(item => `
            <div class="cart-item">
                <p>${item.name} - ₹${item.price}</p>
            </div>
        `).join('');
    }

    totalSpan.textContent = total;
}

// Booking form submission
document.getElementById("booking-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let fullName = document.getElementById("full-name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    let servicesList = "";
    for (let i = 0; i < cart.length; i++) {
        servicesList += cart[i].name + " - ₹" + cart[i].price + "\n";
    }

    let templateParams = {
        full_name: fullName,
        email: email,
        phone: phone,
        services: servicesList,
        total_amount: total,
        date: new Date().toLocaleDateString()
    };

    // Send Email
    emailjs.send("service_il33iw3", "template_embfc5q", templateParams)
        .then(function (response) {
            alert("Booking confirmed! We have received your request.");
            document.getElementById("booking-form").reset();
            cart = [];
            total = 0;
            updateCart();
        })
        .catch(function (error) {
            alert("Error sending email: " + error.text);
        });
});

// Newsletter form submission
document.getElementById("newsletter-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for subscribing to our newsletter!");
    this.reset();
});

// Scroll to services
function scrollToServices() {
    document.getElementById("services").scrollIntoView({ behavior: "smooth" });
}