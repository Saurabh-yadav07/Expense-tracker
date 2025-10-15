  const expenseForm = document.getElementById('expense-form');
  const expenseTableBody = document.querySelector('#expense-table tbody');
  const totalAmountEl = document.getElementById('total-amount');

  let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
  let editIndex = -1;

  function renderExpenses() {
    expenseTableBody.innerHTML = '';
    let total = 0;

    expenses.forEach((exp, index) => {
      total += Number(exp.amount);
      expenseTableBody.innerHTML += `
        <tr>
          <td>${exp.name}</td>
          <td>₹${exp.amount}</td>
          <td>${exp.date}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" onclick="editExpense(${index})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteExpense(${index})">Delete</button>
          </td>
        </tr>
      `;
    });

    totalAmountEl.textContent = total;
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }

  expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('expense-name').value;
    const amount = document.getElementById('expense-amount').value;
    const date = document.getElementById('expense-date').value;

    const expense = { name, amount, date };

    if (editIndex === -1) {
      expenses.push(expense);
    } else {
      expenses[editIndex] = expense;
      editIndex = -1;
      expenseForm.querySelector('button').textContent = 'Add Expense';
    }

    expenseForm.reset();
    renderExpenses();
  });

  function deleteExpense(index) {
    expenses.splice(index, 1);
    renderExpenses();
  }

  function editExpense(index) {
    const exp = expenses[index];
    document.getElementById('expense-name').value = exp.name;
    document.getElementById('expense-amount').value = exp.amount;
    document.getElementById('expense-date').value = exp.date;
    editIndex = index;
    expenseForm.querySelector('button').textContent = 'Update Expense';
  }

  // Load existing data on start
  renderExpenses();