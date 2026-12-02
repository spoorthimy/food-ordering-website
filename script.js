let cart = [];
let total = 0;

function addToCart(name, price) {
cart.push({name: name, price: price});
total += price;

displayCart();

alert(name + " added to cart successfully!");

}

function displayCart() {
let items = "";

cart.forEach(function(item, index) {
    items += (index + 1) + ". " + item.name + " - ₹" + item.price + "<br>";
});

$("#cartItems").html(items);
$("#total").text("Total: ₹" + total);

}

function placeOrder() {
if (cart.length === 0) {
alert("Please add food items to your cart!");
} else {
alert("Your order placed successfully! Thank you for choosing Foodie.");
cart = [];
total = 0;
$("#cartItems").text("No items added yet.");
$("#total").text("Total: ₹0");
}
}