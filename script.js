
let balance = 25000;
let atmPin = "1234";

function login() {
    let enteredPin = document.getElementById("pin").value;

    if (enteredPin === atmPin) {
        document.getElementById("login").style.display = "none";
        document.getElementById("menu").style.display = "block";
        document.getElementById("message").innerText = "";
    } else {
        document.getElementById("message").innerText =
            "Incorrect PIN! Please try again.";
    }
}

function checkBalance() {
    document.getElementById("result").innerText =
        "Available Balance: ₹" + balance;
}

function deposit() {
    let amount = Number(prompt("Enter deposit amount:"));

    if (Number.isFinite(amount) && amount > 0) {
        balance += amount;
        document.getElementById("result").innerText =
            "Successfully deposited ₹" + amount;
    } else {
        alert("Please enter a valid amount!");
    }
}

function withdraw() {
    let amount = Number(prompt("Enter withdrawal amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount!");
    } else if (amount > balance) {
        alert("Insufficient balance!");
    } else {
        balance -= amount;
        document.getElementById("result").innerText =
            "Successfully withdrawn ₹" + amount;
    }
}

function changePin() {
    let oldPin = prompt("Enter your current PIN:");

    if (oldPin === atmPin) {
        let newPin = prompt("Enter your new 4-digit PIN:");

        if (/^\d{4}$/.test(newPin)) {
            atmPin = newPin;
            alert("PIN changed successfully!");
        } else {
            alert("PIN must contain exactly 4 digits.");
        }
    } else {
        alert("Incorrect current PIN!");
    }
}

function logout() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("login").style.display = "block";
    document.getElementById("pin").value = "";
    document.getElementById("result").innerText = "";
}
