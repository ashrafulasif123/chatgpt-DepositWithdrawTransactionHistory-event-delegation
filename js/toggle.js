function parentAccordion(parentAccordion, buttonOptions) {
    const parent = document.getElementById(parentAccordion)

    parent.addEventListener('click', function (event) {
        const targetButton = event.target

        if (targetButton.matches('button')) {
            const targetId = targetButton.dataset.target
            const targetContent = document.getElementById(targetId)

            // Reset all buttons & hide all content
            document.querySelectorAll(`.${buttonOptions}`).forEach(button => {
                button.classList.remove('bg-red-400')
                document.getElementById(button.dataset.target).classList.add('hidden')
            })

            // Activate current button & content
            targetButton.classList.add('bg-red-400')
            targetContent.classList.remove('hidden')

            // Message & Stat View handling
            document.getElementById('message-body').classList.add('hidden')

            if (targetContent.id === SECTIONS.TRANSACTION || targetContent.id === SECTIONS.HISTORY) {
                document.getElementById('stat-view').classList.add('hidden')
            } else {
                document.getElementById('stat-view').classList.remove('hidden')
            }
        }
    })
}
