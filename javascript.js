const button = document.getElementById(`addBtn`);
button.addEventListener("click", function (event) {
  event.preventDefault();

  const items = document.getElementById(`item`);
  const quantity = document.getElementById(`qty`);
  const prices = document.getElementById(`price`);

  const tr = document.createElement("tr");
  const td1 = document.createElement("td");
  td1.innerHTML = items.value;
  const td2 = document.createElement("td");
  td2.innerHTML = quantity.value;
  const td3 = document.createElement("td");
  td3.innerHTML = prices.value;

  // ----------------------total----------------------//

  const td4 = document.createElement("td");
  td4.className = "allTotal";

  const total = parseFloat(quantity.value) * prices.value;
  td4.innerHTML = isNaN(total) ? "0" : total.toFixed(2);

  // ------------------------------(delet)action------------------------------//

  const td5 = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.className = "btn btn-danger btn-sm";

  deleteBtn.addEventListener("click", function () {
    tr.remove();
  });
  td5.appendChild(deleteBtn);

  // ------------------------------End (delet)action------------------------------//

  // ---------------------------allListTotal---------------------------//

  function calculateTotal() {
    let sum = 0;
    const totals = document.querySelectorAll(".allTotal");
    totals.forEach((td) => {
      sum += parseFloat(td.innerHTML) || 0;
    });
      document.getElementById("overallTotal").innerText = sum;
  }

  // ---------------------------End allListTotal---------------------------//

  const table = document.querySelector("table");
  table.style.display = "table";

  tr.append(td1, td2, td3, td4, td5);


  document.querySelector("tbody").append(tr);
  calculateTotal();
  [items, quantity, prices].forEach((input) => (input.value = ""));
});