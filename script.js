const cardWrapper = document.querySelector('.content-cards')
const searchInput = document.getElementById('search-input')
const searchButton = document.getElementById('search-button')

console.log(searchButton)
console.log(searchInput)

const films = [
  {
    id: 0,
    title: 'Марсианин 1',
    original: 'The Martian 2015',
    category: 'Фантастика, приключения',
    rating: 7.8,
    link: '/film.html',
    Image: './Images/film.png',
  },
  {
    id: 1,
    title: 'Марсианин 2',
    original: 'The Martian 2015',
    category: 'Фантастика, приключения',
    rating: 7.7,
    link: '/film.html',
    Image: './Images/film.png',
  },
  {
    id: 2,
    title: 'Марсианин 3',
    original: 'The Martian 2015',
    category: 'Фантастика, приключения',
    rating: 7.5,
    link: '/film.html',
    Image: './Images/film.png',
  },
]

const render = (array) => {
  cardWrapper.innerHTML = ''

  array.forEach((item) => {
    cardWrapper.insertAdjacentHTML(
      'beforeend',
      `
        <a href="${item.link}" class="content-cards_item">
          <div class="content-cards_item-img">
            <img src="${item.Image}" alt="film__Mars"></div>
          <div class="content-cards_item-title">
           <h5>${item.title},</h5>
           <span>${item.original}</span>
            </div><p class="content-cards_item-description">${item.category}</p>
           <p class="content-cards_item-reting">${item.rating}</p>
        </a>
    `
    )
  })
}

searchButton.addEventListener('click', () => {
  render(films.filter((item) => item.title.includes(searchInput.value)))
})

render(films)
