// Welcome Message
window.onload = function () {
    console.log("Welcome to Food Rescue Network");
};

// Donate Button Click
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", function () {
        alert("Thank you! Your request has been submitted successfully. ❤️");
    });
});