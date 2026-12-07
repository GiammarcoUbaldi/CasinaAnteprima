// Pulsante per fermare e far ripartire le foto della home
const pause = document.querySelector('.pause');
if (pause) {
    pause.hidden = false;
    pause.addEventListener('click', () => {
        const stopped = pause.closest('.hero').classList.toggle('paused');
        pause.setAttribute('aria-pressed', String(stopped));
        pause.textContent = stopped ? 'Riprendi le foto' : 'Ferma le foto';
    });
}

// La Cucina: si passa da Menu a Specialità; all'apertura si vede il Menu
const switcher = document.querySelector('.switch');
if (switcher) {
    const tabs = [...switcher.querySelectorAll('button')];
    const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
    const show = (index) => tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
    });

    switcher.setAttribute('role', 'tablist');
    tabs.forEach((tab, i) => {
        tab.setAttribute('role', 'tab');
        panels[i].setAttribute('role', 'tabpanel');
        panels[i].setAttribute('aria-labelledby', tab.id);
        tab.addEventListener('click', () => {
            show(i);
            history.replaceState(null, '', '#' + panels[i].id);
        });
        // frecce sinistra/destra da tastiera
        tab.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            const other = tabs[(i + 1) % tabs.length];
            other.click();
            other.focus();
        });
    });

    switcher.hidden = false;
    // un link che finisce con #specialita apre direttamente quella sezione
    show(location.hash === '#specialita' ? 1 : 0);
}
