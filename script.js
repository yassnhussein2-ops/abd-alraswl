let cartCount = 0;

const countElement = document.getElementById("cart-count");
const messageElement = document.getElementById("cart-message");

document.querySelectorAll(".add-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        cartCount++;

        countElement.textContent = cartCount;

        messageElement.textContent =
            "تم إضافة " + button.dataset.item + " للطلب ✓";

    });

});