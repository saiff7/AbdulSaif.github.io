// Filter project sections by category (a section can have several, space-separated)
const filterButtons = document.querySelectorAll('.filter-btn');
const projectSections = document.querySelectorAll('.project-detail');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        projectSections.forEach(section => {
            const categories = (section.dataset.category || '').split(' ');
            const show = filter === 'all' || categories.includes(filter);
            section.classList.toggle('hidden', !show);
        });
    });
});
