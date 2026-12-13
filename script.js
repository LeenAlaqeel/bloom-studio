// Product names (same as the input ids) and prices
var products = ["rose", "tulip", "sunflower", "lily"];
var prices = [150, 120, 90, 180];
var imageNumber = 0;

// Open and close the menu on small screens
function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}

// Display today's date
function showDate() {
  var today = new Date();
  document.getElementById("today").innerHTML = "Today: " + today.toDateString();
}

// Change the featured image
function changeImage() {
  imageNumber = (imageNumber + 1) % products.length;
  document.getElementById("mainImage").src = "images/" + products[imageNumber] + ".svg";
}

// Add one bouquet to the cart
function addToCart(name) {
  var qty = Number(localStorage.getItem(name)) + 1;
  localStorage.setItem(name, qty);
  document.getElementById("cartMessage").innerHTML = "Added to cart!";
  alert("The bouquet was added to your cart.");
}

// Show or hide the contact information
function toggleInfo() {
  var info = document.getElementById("contactInfo");
  if (info.style.display === "none") {
    info.style.display = "block";
  } else {
    info.style.display = "none";
  }
}

// Fill the quantities saved from the Products page
function loadCart() {
  for (var i = 0; i < products.length; i++) {
    document.getElementById(products[i]).value = Number(localStorage.getItem(products[i]));
  }
  calculateTotal();
}

// Calculate subtotal, discount, shipping and total
function calculateTotal() {
  var subtotal = 0;
  for (var i = 0; i < products.length; i++) {
    var qty = Number(document.getElementById(products[i]).value);
    if (qty < 0 || qty % 1 !== 0) {
      qty = 0;
      document.getElementById(products[i]).value = 0;
    }
    localStorage.setItem(products[i], qty);
    subtotal += qty * prices[i];
  }
  var discount = 0;
  if (subtotal >= 300) {
    discount = subtotal * 0.10;
  }
  var shipping = 0;
  if (subtotal > 0) {
    shipping = 25;
  }
  var total = subtotal - discount + shipping;
  document.getElementById("subtotal").innerHTML = subtotal;
  document.getElementById("discount").innerHTML = discount;
  document.getElementById("shipping").innerHTML = shipping;
  document.getElementById("total").innerHTML = total;
  return total;
}

// Validate the form and show the confirmation
function confirmOrder() {
  var total = calculateTotal();
  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var address = document.getElementById("address").value.trim();
  var delivery = document.getElementById("delivery").value;

  if (total === 0) {
    alert("Your cart is empty.");
  } else if (name === "" || email === "" || phone === "" || address === "") {
    alert("Please fill in all fields.");
  } else if (email.indexOf("@") < 1 || email.indexOf(".") === -1) {
    alert("Please enter a valid email.");
  } else if (phone.length !== 10 || isNaN(phone)) {
    alert("Phone number must be 10 digits.");
  } else if (!document.getElementById("agree").checked) {
    alert("Please confirm your order details.");
  } else {
    var box = document.getElementById("confirmation");
    box.textContent = "Thank you " + name + "! Your order (" + total + " SAR) will be delivered to " + address + " in the " + delivery.toLowerCase() + ". (Simulated order)";
  }
  return false; // stay on the same page
}

// Clear the cart and the message
function resetOrder() {
  for (var i = 0; i < products.length; i++) {
    document.getElementById(products[i]).value = 0;
  }
  calculateTotal();
  document.getElementById("confirmation").textContent = "";
  return true;
}
