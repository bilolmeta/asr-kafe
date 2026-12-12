
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('open');

  menuToggle.textContent =
    navbar.classList.contains('open') ? '✕' : '☰';
});

document.querySelectorAll('.navbar a, .category-pills a')
  .forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      menuToggle.textContent = '☰';
    });
  });

// TAOMLARNI QIDIRISH

const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.food-card')];
const groups = [...document.querySelectorAll('.food-group')];
const noResults = document.getElementById('noResults');

searchInput.addEventListener('input', () => {

  const query = searchInput.value
    .trim()
    .toLocaleLowerCase();

  let visibleCount = 0;

  cards.forEach(card => {

    const text = (
      card.dataset.name + ' ' + card.innerText
    ).toLocaleLowerCase();

    const match = text.includes(query);

    card.hidden = !match;

    if (match) {
      visibleCount++;
    }
  });

  groups.forEach(group => {

    group.hidden = ![
      ...group.querySelectorAll('.food-card')
    ].some(card => !card.hidden);

  });

  noResults.hidden = visibleCount !== 0;

});
