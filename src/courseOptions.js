// the live render server; set VITE_SERVER_URL to test against a local one
export const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'https://moneywise-server-plb5.onrender.com'

// these lists match the joi rules on the server
export const CATEGORIES = ['Budgeting', 'Investing', 'Debt', 'Retirement', 'Taxes']
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced']
