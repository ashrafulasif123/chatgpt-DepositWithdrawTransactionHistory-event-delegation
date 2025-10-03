// 🔹 State Object
const state = {
    PIN: '123',
    totalDeposits: [],
    totalWithdraws: []
}

// 🔹 Transaction Types
const TRANSACTION_TYPES = {
    DEPOSIT: 'deposit',
    WITHDRAW: 'withdraw'
}

// 🔹 Alert Types
const ALERT_TYPES = {
    SUCCESS: 'alert-success',
    ERROR: 'alert-error',
    INFO: 'alert-info'
}

// 🔹 Sections
const SECTIONS = {
    TRANSACTION: 'section3',
    HISTORY: 'section4'
}

// Destructure if needed globally
const { PIN, totalDeposits, totalWithdraws } = state