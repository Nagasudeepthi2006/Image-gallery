const buttons = document.querySelectorAll('.buttons button');
const galleryItems = document.querySelectorAll('.gallery-item');
const searchInput = document.getElementById('searchInput');

function filterGallery() {
  const activeButton = document.querySelector('.buttons button.active');
  const filter = activeButton ? activeButton.getAttribute('data-filter') : 'all';
  const searchTerm = searchInput.value.trim().toLowerCase();

  galleryItems.forEach(item => {
    const matchesCategory = filter === 'all' || item.classList.contains(filter);
    const keywords = item.getAttribute('data-keywords') || '';
    const altText = item.querySelector('img').alt || '';

    const matchesSearch = keywords.toLowerCase().includes(searchTerm) || altText.toLowerCase().includes(searchTerm);

    if (matchesCategory && (searchTerm === '' || matchesSearch)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    filterGallery();
  });
});

searchInput.addEventListener('input', () => {
  filterGallery();
});
