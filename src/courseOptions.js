// the live render server; set VITE_SERVER_URL to test against a local one
export const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'https://moneywise-server-plb5.onrender.com'

// these lists match the joi rules on the server
export const CATEGORIES = ['Budgeting', 'Investing', 'Debt', 'Retirement', 'Taxes']
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

// pictures the add and edit forms accept (same rules as the server)
export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024
