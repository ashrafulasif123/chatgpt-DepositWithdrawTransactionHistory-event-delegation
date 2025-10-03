// Initialize Accordion
parentAccordion('parent-accordion', 'button-option')

// Parent account click handling
document.getElementById('parent-account').addEventListener('click', (event) => {
    event.preventDefault()
    const clickedButton = event.target

    if (clickedButton.tagName !== 'BUTTON') return

    if (clickedButton.id === 'add-money-button') {
        handleTransaction('add-money-input', 'add-money-input-pin', TRANSACTION_TYPES.DEPOSIT)
    } 
    else if (clickedButton.id === 'cash-withdraw-button') {
        handleTransaction('cash-withdraw-input', 'cash-withdraw-pin-input', TRANSACTION_TYPES.WITHDRAW)
    }
})
