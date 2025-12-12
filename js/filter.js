function filterPets(searchTriggered = false) {
    const filters = ['gender-filter','age-filter','fur-filter','color-filter'].map(id => document.getElementById(id).value);
    const search = document.getElementById('name-search').value.trim().toLowerCase();
    const grid = document.getElementById('pets-grid');
    const cards = document.querySelectorAll('.pet-card');
    
    grid.querySelector('.no-results')?.remove();
    grid.querySelector('.error-404')?.remove();
    
    let found = false;
    
    cards.forEach(card => {
        const show = filters.every((f,i) => f === 'all' || card.dataset[['gender','age','fur','color'][i]] === f) &&
                    (!search || card.querySelector('.pet-name').textContent.toLowerCase().includes(search));
        
        card.style.display = show ? 'block' : 'none';
        if (show) found = true;
    });
    
    if (!found) {
        const errorHTML = `<div class="error-404-content">
        <div class="error-404-title">404</div>
        <div class="error-404-subtitle">Котик не найден!</div>
        <div class="error-404-message">Котика с кличкой "<span class="searched-name">${document.getElementById('name-search').value}</span>" не существует.</div>
        <div class="error-404-suggestions"><p>Попробуйте следующее:</p>
        <ul><li>Проверьте написание клички</li>
        <li>Используйте русские буквы</li>
        <li>Попробуйте сокращенный вариант</li>
        <li>Используйте фильтры</li>
        <li>Посмотрите всех котиков</li></ul></div>
        <button class="error-404-btn" onclick="resetFilters()">Показать всех котиков</button></div>`;
        const msg = document.createElement('div');
        msg.className = search && searchTriggered ? 'error-404' : 'no-results';
        msg.innerHTML = search && searchTriggered ? errorHTML : 'Ничего не найдено. Попробуйте изменить параметры фильтрации.';
        grid.appendChild(msg);
    }
}

const searchByName = () => { document.getElementById('name-search').focus(); filterPets(true); };
const resetFilters = () => { document.querySelectorAll('.filter-select').forEach(s => s.value = 'all'); document.getElementById('name-search').value = ''; filterPets(); };

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.filter-select').forEach(s => s.addEventListener('change', () => filterPets(false)));
    const nameSearch = document.getElementById('name-search');
    nameSearch?.addEventListener('keypress', e => e.key === 'Enter' && searchByName());
    nameSearch?.addEventListener('input', () => !nameSearch.value && filterPets(false));
    document.getElementById('search-btn')?.addEventListener('click', searchByName);
    document.getElementById('reset-filters')?.addEventListener('click', resetFilters);
    document.querySelectorAll('.pet-button').forEach(b => b.addEventListener('click', () => document.getElementById('question-form').scrollIntoView({behavior: 'smooth'})));
});