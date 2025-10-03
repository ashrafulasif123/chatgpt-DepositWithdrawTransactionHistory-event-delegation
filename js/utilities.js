// 🔹 Show Message Helper
function showMessage(text, alertColor) {
    const messageBox = document.getElementById('message-body')
    messageBox.classList.remove('hidden')
    messageBox.querySelector('#message').innerText = text

    // Remove old colors and add new
    messageBox.classList.remove(ALERT_TYPES.SUCCESS, ALERT_TYPES.INFO, ALERT_TYPES.ERROR)
    messageBox.classList.add(alertColor)
}

// 🔹 Transaction History Row Generator
function transactionHistoryRow(depositOrWithdraw, money, remainingBalance) {
    const availableTransaction = document.getElementById('available-transaction')
    availableTransaction.classList.add('hidden')

    const section = document.getElementById(SECTIONS.TRANSACTION)
    section.querySelector('#transaction-header').classList.remove('hidden')

    const transactionHistory = document.getElementById('transaction-history')
    let serial = transactionHistory.children.length + 1

    const tr = document.createElement('tr')
    ;['' + serial, depositOrWithdraw, money, remainingBalance].forEach(text => {
        const td = document.createElement('td')
        td.innerText = text
        tr.appendChild(td)
    })

    transactionHistory.appendChild(tr)
}

// 🔹 Validation Helper
function validateTransaction(amountInputValue, pinInputValue, amountNumber) {
    if (amountInputValue === '' || pinInputValue === '') {
        showMessage('Amount or Pin input field cannot be empty', ALERT_TYPES.ERROR)
        return false
    }
    if (isNaN(amountNumber)) {
        showMessage('Please Provide valid Positive number', ALERT_TYPES.ERROR)
        return false
    }
    if (amountNumber <= 0) {
        showMessage('Amount cannot be 0 or Negative', ALERT_TYPES.ERROR)
        return false
    }
    if (pinInputValue !== PIN) {
        showMessage('Your pin is wrong', ALERT_TYPES.ERROR)
        return false
    }
    return true
}

// 🔹 Transaction Handler
function handleTransaction(amountId, pinId, transactionType) {
    const amountInputValue = document.getElementById(amountId).value.trim()
    const pinInputValue = document.getElementById(pinId).value.trim()
    const amountNumber = Number(amountInputValue)

    if (!validateTransaction(amountInputValue, pinInputValue, amountNumber)) return

    const balanceEl = document.getElementById('balance')
    const remainingBalanceEl = document.getElementById('remaining-balance')
    let balance = Number(balanceEl.innerText)

    if (transactionType === TRANSACTION_TYPES.DEPOSIT) {
        if (amountNumber < 100) {
            showMessage('Your deposit must be at least 100 or more', ALERT_TYPES.ERROR)
            return
        }

        balance += amountNumber
        showMessage(`You have Successfully deposited ${amountNumber}`, ALERT_TYPES.INFO)
        transactionHistoryRow('Deposit', amountNumber, balance)

        // Update Total Deposit
        totalDeposits.push(amountNumber)
        const totalDepositAmount = totalDeposits.reduce((acc, d) => acc + d, 0)
        document.getElementById('deposit').innerText = totalDepositAmount
    }

    if (transactionType === TRANSACTION_TYPES.WITHDRAW) {
        if (amountNumber > balance) {
            showMessage('Not Enough Balance', ALERT_TYPES.ERROR)
            return
        }

        balance -= amountNumber
        showMessage(`You have Successfully withdrawn ${amountNumber}`, ALERT_TYPES.SUCCESS)
        transactionHistoryRow('Withdraw', amountNumber, balance)

        // Update Total Withdraw
        totalWithdraws.push(amountNumber)
        const totalWithdrawAmount = totalWithdraws.reduce((acc, w) => acc + w, 0)
        document.getElementById('withdraw').innerText = totalWithdrawAmount
    }

    // Update balance everywhere
    balanceEl.innerText = balance
    remainingBalanceEl.innerText = balance
}
