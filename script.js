document.addEventListener('DOMContentLoaded', function() {
    const filter = document.getElementById('category-filter');
    const cakes = document.querySelectorAll('.cake-card');

    filter.addEventListener('change', function() {
        const value = filter.value;
        cakes.forEach(card => {
            if (value === 'all' || card.dataset.category === value) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
});
