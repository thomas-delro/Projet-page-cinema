export function activerEffetBoutons() {
    const boutons = document.querySelectorAll('.bouton');

    for (const bouton of boutons) {
        bouton.addEventListener('mousemove', (event) => {
            const rect = bouton.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            bouton.style.setProperty('--x', x + 'px');
            bouton.style.setProperty('--y', y + 'px');
        });
    }
}