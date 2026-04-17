let expence_name = document.getElementById("expense-name")
let expence_amount = document.getElementById("expense-amount")
let addExpence = document.getElementById("add-expense")
let expenceList = document.getElementById("expense-list")
let totalDisplay = document.getElementById("total")

let expences = []
let editId = null;
displayExpences()

addExpence.addEventListener('click', async () => {
  try {
    const payload = {
      expence_name: expence_name.value,
      amount: expence_amount.value
    };

    await axios.post("http://localhost:3000/add-expences", payload);

    expence_name.value = "";
    expence_amount.value = "";

    displayExpences();

  } catch (err) {
    console.log(err);
  }
});

async function displayExpences() {
  expenceList.innerHTML = "";
  let total = 0;

  try {
    const res = await axios.get("http://localhost:3000/get-expences");

    expences = res.data;

    expences.forEach(exp => {
      total += Number(exp.amount);

      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${exp.expence_name}</td>
        <td>${Number(exp.amount).toFixed(2)}</td>
        <td><button onclick="editExpence(${exp.id})">Edit</button></td>
        <td><button onclick="deleteExpence(${exp.id})">Delete</button></td>
      `;

      expenceList.appendChild(tr);
    });

    totalDisplay.textContent = total.toFixed(2);

  } catch (err) {
    console.error("Error fetching expenses:", err);
  }
}

async function deleteExpence(id) {
  try {
    await axios.delete(`http://localhost:3000/delete-expence/${id}`);
    displayExpences();
  } catch (err) {
    console.log(err);
  }
}
function editExpence(id) {
  let exp = expences.find(e => e.id === id);

  expence_name.value = exp.expence_name;
  expence_amount.value = exp.amount;

  editId = id;
}