
let cart = [];

function addToCart(foodName) {
    let match = foodName.match(/Rs\.\s*(\d+)/);
    let price = match ? Number(match[1]) : 0;
    let name = foodName.replace(/\s*-\s*Rs\.\s*\d+.*$/, "");

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const cartList = document.getElementById("cart-list");
    const cartCount = document.getElementById("cart-count");

    cartList.innerHTML = "";

    let totalItems = 0;
    let totalBill = 0;

    cart.forEach((item, index) => {
        totalItems += item.quantity;
        totalBill += item.price * item.quantity;

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${item.name}</strong><br>
            Price: Rs. ${item.price}<br>
            Quantity: ${item.quantity}<br>
            Subtotal: Rs. ${item.price * item.quantity}<br>
        `;

        const minusBtn = document.createElement("button");
        minusBtn.textContent = "-";
        minusBtn.onclick = function() {
            item.quantity--;
            if (item.quantity <= 0) {
                cart.splice(index, 1);
            }
            updateCart();
        };

        const plusBtn = document.createElement("button");
        plusBtn.textContent = "+";
        plusBtn.onclick = function() {
            item.quantity++;
            updateCart();
        };

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = function() {
            cart.splice(index, 1);
            updateCart();
        };

        li.appendChild(minusBtn);
        li.appendChild(plusBtn);
        li.appendChild(removeBtn);

        cartList.appendChild(li);
    });

    cartCount.textContent = "Total Items: " + totalItems;
    let deliveryOption = document.getElementById("delivery-option");
let deliveryCharge = Number(deliveryOption.value);

document.getElementById("food-total").textContent =
    "Food Total: Rs. " + totalBill;

document.getElementById("delivery-total").textContent =
    "Delivery: Rs. " + deliveryCharge;

document.getElementById("grand-total").textContent =
    "Grand Total: Rs. " + (totalBill + deliveryCharge);

    const totalElement = document.getElementById("cart-total");
    if (totalElement) {
        totalElement.textContent = "Total Bill: Rs. " + totalBill;
    }
}

function clearCart() {
    cart = [];
    updateCart();
}


    function placeOrder() {
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    const deliveryCharge = Number(
        document.getElementById("delivery-option").value
    );

    if (!name || !phone || !address) {
        alert("Please fill all customer details!");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "BISMILLAH KITCHEN ORDER\n\n";
    message += "Name: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Address: " + address + "\n\n";
    message += "ORDER DETAILS:\n";

    let foodTotal = 0;

    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        message += item.name + " x " + item.quantity +
            " = Rs. " + subtotal + "\n";
        foodTotal += subtotal;
    });

    let grandTotal = foodTotal + deliveryCharge;

    message += "\nFood Total: Rs. " + foodTotal;
    message += "\nDelivery Charges: Rs. " + deliveryCharge;
    message += "\nFinal Total: Rs. " + grandTotal;

const whatsappNumber = "923057242968";

    if (whatsappNumber.includes("X")) {
        alert("WhatsApp number baad mein add karna hoga.");
        return;
    }

    const url = "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
}