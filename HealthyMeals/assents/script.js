function loginUser() {
    let name = document.getElementById("username").value;
    let contact = document.getElementById("contact").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");
  
    if (name === "" || contact === "" || password === "") {
      error.textContent = "Please fill all fields";
      return;
    }
  
  
    localStorage.setItem("user", name);
  
  
    window.location.href = "home.html";
  }
  
  function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
  }

  let total = 0;
let quantities = {
  chicken: 1,
  smoothie: 1,
  vegbowl: 1
};

function changeQty(item, change) {
  quantities[item] += change;

  if (quantities[item] < 1) quantities[item] = 1;

  document.getElementById(item + "Qty").textContent = quantities[item];
}

function addToCartWithQty(name, price, itemKey) {
  let qty = quantities[itemKey];
  let cart = document.getElementById("cartItems");

  let item = document.createElement("li");
  let itemTotal = price * qty;

  item.textContent = name + " x" + qty + " = Ksh " + itemTotal;

  let removeBtn = document.createElement("button");
  removeBtn.textContent = " ❌";
  removeBtn.onclick = function() {
    cart.removeChild(item);
    total -= itemTotal;
    document.getElementById("total").textContent = total;
  };

  item.appendChild(removeBtn);
  cart.appendChild(item);

  total += itemTotal;
  document.getElementById("total").textContent = total;
}

function goToMenu() {
  window.location.href = "menu.html";
}


function checkout() {
  if (cartItemsData.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  localStorage.setItem("receiptItems", JSON.stringify(cartItemsData));
  localStorage.setItem("receiptTotal", total);
  localStorage.setItem("receiptDate", new Date().toLocaleString());

  window.location.href = "receipt.html";
}


function loadReceipt() {
  let items = JSON.parse(localStorage.getItem("receiptItems"));
  let total = localStorage.getItem("receiptTotal");
  let date = localStorage.getItem("receiptDate");

  if (!items || items.length === 0) {
    document.body.innerHTML = "<h2>No receipt data found.</h2>";
    return;
  }

  document.getElementById("receiptDate").textContent = date;
  document.getElementById("receiptTotal").textContent = total;

  let body = document.getElementById("receiptBody");

  items.forEach(item => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>${item.itemTotal}</td>
    `;
    body.appendChild(row);
  });
}


function goHome() {
  localStorage.removeItem("receiptItems");
  localStorage.removeItem("receiptTotal");
  localStorage.removeItem("receiptDate");
  window.location.href = "home.html";
}


