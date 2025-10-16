document.addEventListener("DOMContentLoaded", function () {
  const plusButtons = document.querySelectorAll(".plus-btn");
  const minusButtons = document.querySelectorAll(".minus-btn");
  const deleteButtons = document.querySelectorAll(".delete-btn");
  const likeButtons = document.querySelectorAll(".like-btn");
  const totalPriceElement = document.querySelector(".total-price");

  // Function to update total price
  function updateTotal() {
    const itemRows = document.querySelectorAll(".cart-item");
    let total = 0;

    itemRows.forEach((row) => {
      const price = parseFloat(row.querySelector(".price").textContent.replace("$", ""));
      const quantity = parseInt(row.querySelector(".quantity").textContent);
      total += price * quantity;
    });

    totalPriceElement.textContent = "$" + total.toFixed(2);
  }

  // Increase quantity
  plusButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantity = this.parentElement.querySelector(".quantity");
      quantity.textContent = parseInt(quantity.textContent) + 1;
      updateTotal();
    });
  });

  // Decrease quantity
  minusButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const quantity = this.parentElement.querySelector(".quantity");
      const current = parseInt(quantity.textContent);
      if (current > 1) {
        quantity.textContent = current - 1;
        updateTotal();
      }
    });
  });

  // Delete item
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      this.closest(".cart-item").remove();
      updateTotal();
    });
  });

  // Like item
  likeButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      this.classList.toggle("liked");
      // You can style `.liked` in CSS (e.g. change heart color to red)
    });
  });

  // Initialize total on page load
  updateTotal();
});
