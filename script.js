// This function calculates the subtotal based on the selected meal and quantity.
function calculateSubtotal(order, quantity) {
    let price;
    switch (order) {
        case "Chicken meal (PHP 75)":
            price = 75;
            break;
        case "Pork meal (PHP 85)":
            price = 85;
            break;
        case "Beef meal (PHP 105)":
            price = 105;
            break;
        default:
            return "NA";}
    // The subtotal is calculated by multiplying the price of the selected meal by the quantity ordered.
    return price * quantity;}
// This function calculates the discount based on the customer type. Students receive a 20% discount, while faculty/staff do not receive any discount.
function calculateDiscount(total, custtype) {
    if (custtype === "Student") {
        return total * 0.20;} 
    else {
        return 0;}}
// This function generates the receipt by gathering all the input values, calculating the subtotal, discount, and total, and then displaying the receipt in the designated area on the webpage.
function printReceipt() {
    // Gathering input values from the form, including the customer's full name, grade and section, selected meal, quantity, and customer type.
    let fullname = document.getElementById("fullname").value;
    let gradesection = document.getElementById("gradesection").value;
    let meal = document.getElementById("meal").value;
    let qty = document.getElementById("qty").value;
    let custtype = document.getElementById("custtype").value;
    let subtotal = calculateSubtotal(meal, qty);
    let discount = calculateDiscount(subtotal, custtype);
    let total = subtotal - discount;
    document.getElementById("receipt").innerHTML =
        // Displaying the receipt with all the relevant information, including the customer's name, grade and section, order details, subtotal, discount, and total amount due.
        "Name: " + fullname + 
        "<br>Grade & Section: " + gradesection + 
        "<br>Order: " + meal + 
        "<br>Quantity: " + qty + 
        "<br>Customer Type: " + custtype + 
        "<br>Subtotal: PHP " + subtotal + 
        "<br>Discount: PHP " + discount + 
        "<br>Total: PHP " + total + 
        "<br><br>Thank you for your patronage!";
    //Prevent the form from submitting and refreshing the page, allowing the receipt to be displayed without interruption.
    return false;}