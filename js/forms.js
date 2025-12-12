document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    alert(`Форма отправлена!\n${Array.from(new FormData(e.target)).map(([k,v]) => `${k}: ${v}`).join('\n')}`);
    e.target.reset();
}));

document.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('adoption-date');
    dateInput && (dateInput.min = new Date().toISOString().split('T')[0]);
});