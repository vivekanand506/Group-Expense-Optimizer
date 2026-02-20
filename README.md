# Group Expense Optimizer

A web application to manage group expenses and automatically calculate debts among members. Built with React for the frontend and Express.js for the backend.

## Features

- **Member Management**: Add and view group members
- **Expense Tracking**: Record expenses with payer, amount, and description
- **Debt Calculation**: Automatically calculate who owes what to whom
- **Transaction History**: View all recorded expenses
- **Responsive UI**: Modern, responsive design with Tailwind CSS

## Technologies Used

### Frontend
- React 19.2.0
- Vite 7.3.1 (build tool and dev server)
- Tailwind CSS 4.2.0 (styling)
- React Icons 5.5.0 (icons)
- PostCSS 8.5.6 (CSS processing)

### Backend
- Node.js
- Express.js 4.18.2 (web framework)
- CORS 2.8.5 (cross-origin resource sharing)

## Installation

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3001`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`

## Usage

1. Open your browser and go to `http://localhost:5173`
2. Add group members using the "Add Member" section
3. Record expenses by selecting who paid, entering the amount, and adding a description
4. View calculated debts in the "Debts" section
5. Check transaction history in the "Transactions" section

## API Endpoints

The backend provides the following REST API endpoints:

### Members
- `GET /members` - Retrieve all members
- `POST /members` - Add a new member
  - Body: `{ "name": "Member Name" }`

### Expenses
- `GET /expenses` - Retrieve all expenses
- `POST /expenses` - Add a new expense
  - Body: `{ "paidBy": "Member Name", "amount": 100.00, "description": "Expense description" }`

### Transactions
- `GET /transactions` - Retrieve all transactions (same as expenses)

### Debts
- `GET /debts` - Calculate and retrieve current debts
  - Returns an array of debt objects: `[{ "from": "Member A", "to": "Member B", "amount": 50.00 }]`

## Project Structure

```
group-expense-optimizer/
├── backend/
│   ├── server.js          # Express server with API endpoints
│   ├── package.json       # Backend dependencies and scripts
│   └── data.json          # Data storage (members, expenses)
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Main React component
│   │   ├── index.css      # Global styles and Tailwind imports
│   │   └── main.jsx       # React app entry point
│   ├── package.json       # Frontend dependencies and scripts
│   ├── postcss.config.js  # PostCSS configuration for Tailwind
│   └── vite.config.js     # Vite configuration
└── README.md              # This file
```

## Development

### Frontend Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend Scripts
- `npm start` - Start the Express server

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Troubleshooting

### Common Issues

1. **Port already in use**: If you get an EADDRINUSE error, make sure no other processes are using ports 3001 (backend) or 5173 (frontend).

2. **CORS errors**: The backend is configured with CORS to allow requests from the frontend.

3. **Data persistence**: Data is stored in `backend/data.json`. Make sure the backend has write permissions to this file.

4. **Build issues**: Ensure all dependencies are installed with `npm install` in both frontend and backend directories.

For more help, check the console logs or open an issue in the repository.