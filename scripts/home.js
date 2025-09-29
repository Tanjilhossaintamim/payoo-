// navItems
const navItems = [
  { id: "add-money", img: "./assets/wallet 1.png", text: "Add Money" },
  { id: "cashout", img: "./assets/send.png", text: "Cashout" },
  { id: "transfer-money", img: "./assets/money 1.png", text: "Transfer Money" },
  { id: "get-bonus", img: "./assets/financial 1.png", text: "Get Bonus" },
  { id: "pay-bill", img: "./assets/purse 1.png", text: "Pay Bill" },
  {
    id: "transactions",
    img: "./assets/transaction 1.png",
    text: "Transactions",
  },
];
// catch nav container
const navContainer = document.getElementById("nav-container");
const transactionContainer = document.getElementById("transactionContainer");

// create and append nav items
navItems.forEach((item) => {
  const navItem = createNavItem(item);
  navContainer.appendChild(navItem);
});

function createNavItem(item) {
  const navItem = document.createElement("div");
  navItem.setAttribute("id", item.id);
  navItem.classList.add("nav-item");
  const image = document.createElement("img");
  image.setAttribute("src", item.img);
  image.setAttribute("alt", item.text.toLowerCase());
  const text = document.createElement("p");
  text.innerText = item.text;
  navItem.appendChild(image);
  navItem.appendChild(text);
  return navItem;
}
// handle active state
navContainer.addEventListener("click", (event) => {
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });
  const navItem = event.target.closest(".nav-item");
  if (navItem) {
    navItem.classList.add("active");
    transactionContainer.innerHTML = "";
    if (navItem.getAttribute("id") == "add-money") {
      transactionContainer.innerHTML = `<h3>Add Money</h3>
                <div class="form-container">
                    <form id="form">
                        <div class="input-group">

                            <label for="bank">Select A Bank</label>
                            <select name="bank" class="input-item">
                                <option value="none" disabled selected>Select A Bank</option>
                                <option value="dbbl">Dbbl</option>
                                <option value="Sonali Banck">Sonali Bank</option>
                                <option value="Islami Bank">Islami Bank</option>
                            </select>
                        </div>
                        <div class="input-group">

                            <label for="bank">Bank Account Number</label>
                            <input class="input-item" type="text" name="Bank Account Number"
                                placeholder="Enter 11 digit account number">
                        </div>
                        <div class="input-group">

                            <label for="bank">Amount to Add</label>
                            <input class="input-item" type="text" name="Bank Account Number"
                                placeholder="Add Amount to withdraw" id="withdraw-amount" required>
                        </div>
                        <button type="submit" id="submitBtn">Add Money</button>

                    </form>
                </div>`;
      const form = document.getElementById("form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let balance = document.getElementById("balance-amount");

        let withdraw_amount = document.getElementById("withdraw-amount").value;
        const calculate =
          parseInt(balance.innerText) + parseInt(withdraw_amount);
        console.log(balance);
        balance.innerText = calculate;
        console.log(calculate);
      });
    }
  }
});
