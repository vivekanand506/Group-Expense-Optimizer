import { useState, useEffect } from 'react'
import { FaPlus, FaUsers, FaDollarSign, FaList, FaFilter, FaSpinner, FaCheck, FaExclamationTriangle } from 'react-icons/fa'

const API_BASE = 'http://localhost:3001'

function App() {
  const [members, setMembers] = useState([])
  const [expenses, setExpenses] = useState([])
  const [debts, setDebts] = useState([])
  const [newMember, setNewMember] = useState('')
  const [expense, setExpense] = useState({ paidBy: '', amount: '', description: '' })
  const [filterMember, setFilterMember] = useState('')
  const [loading, setLoading] = useState({ members: false, expenses: false, debts: false })
  const [message, setMessage] = useState('')
  const [memberAdded, setMemberAdded] = useState(false)
  const [addSuccess, setAddSuccess] = useState(false)

  useEffect(() => {
    fetchMembers()
    fetchExpenses()
    fetchDebts()
  }, [])

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage(''), 3000)
  }

  const fetchMembers = async () => {
    setLoading(prev => ({ ...prev, members: true }))
    try {
      const res = await fetch(`${API_BASE}/members`)
      const data = await res.json()
      setMembers(data)
    } catch (error) {
      showMessage('Failed to load members', 'error')
    }
    setLoading(prev => ({ ...prev, members: false }))
  }

  const fetchExpenses = async () => {
    setLoading(prev => ({ ...prev, expenses: true }))
    try {
      const res = await fetch(`${API_BASE}/expenses`)
      const data = await res.json()
      setExpenses(data)
    } catch (error) {
      showMessage('Failed to load expenses', 'error')
    }
    setLoading(prev => ({ ...prev, expenses: false }))
  }

  const fetchDebts = async () => {
    setLoading(prev => ({ ...prev, debts: true }))
    try {
      const res = await fetch(`${API_BASE}/debts`)
      const data = await res.json()
      setDebts(data)
    } catch (error) {
      showMessage('Failed to load debts', 'error')
    }
    setLoading(prev => ({ ...prev, debts: false }))
  }

  const addMember = async () => {
    if (!newMember.trim()) return
    setLoading(prev => ({ ...prev, members: true }))
    try {
      const res = await fetch(`${API_BASE}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newMember.trim() })
      })
      if (res.ok) {
        setNewMember('')
        await fetchMembers()
        await fetchDebts()
        showMessage('Member added successfully!')
        setMemberAdded(true)
        setAddSuccess(true)
        setTimeout(() => { setMemberAdded(false); setAddSuccess(false) }, 1500)
      } else {
        const error = await res.json()
        showMessage(error.error || 'Failed to add member', 'error')
      }
    } catch (error) {
      showMessage('Network error. Please try again.', 'error')
    }
    setLoading(prev => ({ ...prev, members: false }))
  }

  const addExpense = async () => {
    if (!expense.paidBy || !expense.amount || !expense.description.trim()) return
    setLoading(prev => ({ ...prev, expenses: true }))
    try {
      const res = await fetch(`${API_BASE}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...expense, description: expense.description.trim() })
      })
      if (res.ok) {
        setExpense({ paidBy: '', amount: '', description: '' })
        await fetchExpenses()
        await fetchDebts()
        showMessage('Expense added successfully!')
      } else {
        const error = await res.json()
        showMessage(error.error || 'Failed to add expense', 'error')
      }
    } catch (error) {
      showMessage('Network error. Please try again.', 'error')
    }
    setLoading(prev => ({ ...prev, expenses: false }))
  }

  const filteredDebts = filterMember ? debts.filter(d => d.from === filterMember || d.to === filterMember) : debts

  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount), 0)

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10">
      <div className="w-full px-4">
        {/* Message Toast */}
        {message && (
          <div className={`fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg flex items-center space-x-2 ${
            message.type === 'error' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
          }`}>
            {message.type === 'error' ? <FaExclamationTriangle /> : <FaCheck />}
            <span>{message.text}</span>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Group Expense Optimizer
          </h1>
          <p className="text-gray-600 text-xl">Track shared expenses and settle debts effortlessly</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 text-center transform hover:scale-105 transition-transform duration-200">
            <FaUsers className="text-blue-500 text-4xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-700 mb-1">Members</h3>
            <p className="text-3xl font-bold text-blue-600">{members.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform duration-200">
            <FaDollarSign className="text-green-500 text-4xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-700 mb-1">Total Expenses</h3>
            <p className="text-3xl font-bold text-green-600">${totalExpenses.toFixed(2)}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-transform duration-200">
            <FaList className="text-red-500 text-4xl mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-gray-700 mb-1">Active Debts</h3>
            <p className="text-3xl font-bold text-red-600">{debts.length}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Members Section */}
          <div className={`rounded-xl shadow-lg p-6 transform hover:shadow-xl transition-shadow duration-200 ${memberAdded ? 'bg-green-50 border-green-200 ring-2 ring-green-100' : 'bg-gradient-to-r from-blue-50 to-white border border-blue-200'}`}>
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <FaUsers className="mr-3 text-blue-600" />
              Group Members
              {loading.members && <FaSpinner className="ml-2 animate-spin text-blue-600" />}
            </h2>
            <div className="flex mb-4">
              <input
                type="text"
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                placeholder="Enter member name"
                className="flex-1 border-2 border-blue-200 rounded-l-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200"
                onKeyPress={(e) => e.key === 'Enter' && addMember()}
                disabled={loading.members}
              />
              <button
                onClick={addMember}
                disabled={loading.members}
                className={`text-white px-6 py-3 rounded-r-lg transition-all duration-200 flex items-center font-medium shadow ${addSuccess ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'} ${loading.members ? 'disabled:opacity-80' : ''}`}
              >
                {loading.members ? <FaSpinner className="animate-spin mr-2 text-white" /> : <FaPlus className="mr-2" />}
                Add
              </button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {members.map((m, i) => (
                <div key={i} className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg px-4 py-3 text-gray-700 font-medium border border-blue-200">
                  {m}
                </div>
              ))}
            </div>
          </div>

          {/* Add Expense Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 transform hover:shadow-xl transition-shadow duration-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <FaDollarSign className="mr-3 text-green-500" />
              Add Expense
              {loading.expenses && <FaSpinner className="ml-2 animate-spin text-green-500" />}
            </h2>
            <div className="space-y-4">
              <select
                value={expense.paidBy}
                onChange={(e) => setExpense({ ...expense, paidBy: e.target.value })}
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                disabled={loading.expenses}
              >
                <option value="">Select who paid</option>
                {members.map((m, i) => <option key={i} value={m}>{m}</option>)}
              </select>
              <input
                type="number"
                value={expense.amount}
                onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
                placeholder="Amount ($)"
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                min="0"
                step="0.01"
                disabled={loading.expenses}
              />
              <input
                type="text"
                value={expense.description}
                onChange={(e) => setExpense({ ...expense, description: e.target.value })}
                placeholder="Description (e.g., Dinner at restaurant)"
                className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                disabled={loading.expenses}
              />
              <button
                onClick={addExpense}
                disabled={loading.expenses}
                className="w-full bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white py-3 rounded-lg transition-all duration-200 flex items-center justify-center font-medium"
              >
                {loading.expenses ? <FaSpinner className="animate-spin mr-2" /> : <FaPlus className="mr-2" />}
                Add Expense
              </button>
            </div>
          </div>
        </div>

        {/* Debts Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8 transform hover:shadow-xl transition-shadow duration-200 w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FaList className="mr-3 text-red-500" />
            Current Debts
            {loading.debts && <FaSpinner className="ml-2 animate-spin text-red-500" />}
          </h2>
          <div className="flex items-center mb-6">
            <FaFilter className="mr-3 text-gray-500" />
            <select
              value={filterMember}
              onChange={(e) => setFilterMember(e.target.value)}
              className="border-2 border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-200 transition-all duration-200"
            >
              <option value="">All Members</option>
              {members.map((m, i) => <option key={i} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="space-y-4">
            {filteredDebts.length === 0 ? (
              <div className="text-center py-8">
                <FaList className="text-gray-300 text-4xl mx-auto mb-3" />
                <p className="text-gray-500 text-lg">No debts to display</p>
                <p className="text-gray-400 text-sm">Add some expenses to see debts calculated</p>
              </div>
            ) : (
              filteredDebts.map((d, i) => (
                <div key={i} className={`p-5 rounded-xl border-l-4 transform hover:scale-102 transition-all duration-200 ${
                  d.from === filterMember ? 'border-red-500 bg-red-50 shadow-md' : 
                  d.to === filterMember ? 'border-green-500 bg-green-50 shadow-md' : 
                  'border-gray-300 bg-gray-50'
                }`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-semibold text-gray-700 text-lg">
                        {d.from} owes {d.to}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">Pending settlement</p>
                    </div>
                    <span className={`font-bold text-2xl ${
                      d.from === filterMember ? 'text-red-600' : 
                      d.to === filterMember ? 'text-green-600' : 
                      'text-gray-600'
                    }`}>
                      ${d.amount.toFixed(2)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Transactions Section */}
        <div className="bg-white rounded-xl shadow-lg p-6 mt-8 transform hover:shadow-xl transition-shadow duration-200 w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
            <FaList className="mr-3 text-blue-500" />
            Transaction History
          </h2>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {expenses.length === 0 ? (
              <div className="text-center py-8">
                <FaDollarSign className="text-gray-300 text-4xl mx-auto mb-3" />
                <p className="text-gray-500 text-lg">No transactions yet</p>
                <p className="text-gray-400 text-sm">Add your first expense to get started</p>
              </div>
            ) : (
              expenses.slice().reverse().map((e, i) => (
                <div key={i} className="flex justify-between items-center p-5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:shadow-md transition-shadow duration-200">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800 text-lg">{e.paidBy}</p>
                    <p className="text-gray-600 mt-1">{e.description}</p>
                    <p className="text-xs text-gray-400 mt-2">{new Date(e.date).toLocaleDateString()} at {new Date(e.date).toLocaleTimeString()}</p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-bold text-green-600 text-xl">${parseFloat(e.amount).toFixed(2)}</p>
                    <p className="text-xs text-gray-500">Split: ${(parseFloat(e.amount) / members.length).toFixed(2)} each</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
