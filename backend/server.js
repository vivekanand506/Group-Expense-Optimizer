const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const DATA_FILE = path.join(__dirname, 'data.json');

app.use(cors());
app.use(express.json());

// Helper to read data
function readData() {
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data);
}

// Helper to write data
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// POST /members
app.post('/members', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const data = readData();
  if (data.members.includes(name)) return res.status(400).json({ error: 'Member already exists' });
  data.members.push(name);
  writeData(data);
  res.json({ message: 'Member added' });
});

// GET /members
app.get('/members', (req, res) => {
  const data = readData();
  res.json(data.members);
});

// POST /expenses
app.post('/expenses', (req, res) => {
  const { paidBy, amount, description } = req.body;
  if (!paidBy || !amount || !description) return res.status(400).json({ error: 'All fields required' });
  const data = readData();
  if (!data.members.includes(paidBy)) return res.status(400).json({ error: 'Payer not a member' });
  data.expenses.push({ paidBy, amount: parseFloat(amount), description, date: new Date().toISOString() });
  writeData(data);
  res.json({ message: 'Expense added' });
});

// GET /expenses
app.get('/expenses', (req, res) => {
  const data = readData();
  res.json(data.expenses);
});

// GET /transactions (same as expenses)
app.get('/transactions', (req, res) => {
  const data = readData();
  res.json(data.expenses);
});

// GET /debts
app.get('/debts', (req, res) => {
  const data = readData();
  const members = data.members;
  const expenses = data.expenses;
  const balances = {};

  // Initialize balances
  members.forEach(m => {
    balances[m] = {};
    members.forEach(n => balances[m][n] = 0);
  });

  // Calculate balances from expenses
  expenses.forEach(exp => {
    const split = exp.amount / members.length;
    members.forEach(m => {
      if (m !== exp.paidBy) {
        balances[m][exp.paidBy] += split;
      }
    });
  });

  // Calculate net debts
  const debts = [];
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      const a = members[i];
      const b = members[j];
      const net = balances[a][b] - balances[b][a];
      if (net > 0) {
        debts.push({ from: a, to: b, amount: net });
      } else if (net < 0) {
        debts.push({ from: b, to: a, amount: -net });
      }
    }
  }

  res.json(debts);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});