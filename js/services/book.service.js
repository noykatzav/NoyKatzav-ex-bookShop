'use strict'

const STORAGE_KEY = 'books'

var gBooks = []
const demoBooks = [
  {
    id: 'bk6F21',
    title: 'The Girl with the Dragon Tattoo',
    price: 110,
    imgUrl: 'imgs/dragon-tattoo.jpg',
    rating: 2,
  },
  {
    id: 'bk7G32',
    title: 'Gone Girl',
    price: 105,
    imgUrl: 'imgs/gone-girl.jpg',
    rating: 2,
  },
  {
    id: 'bk8H43',
    title: 'The Da Vinci Code',
    price: 95,
    imgUrl: 'imgs/da-vinci-code.jpg',
    rating: 2,
  },
  {
    id: 'bk9I54',
    title: 'Fight Club',
    price: 90,
    imgUrl: 'imgs/fight-club.jpg',
    rating: 5,
  },
  {
    id: 'bk10J65',
    title: 'The Hunger Games',
    price: 100,
    imgUrl: 'imgs/hunger-games.jpg',
    rating: 4,
  },
  {
    id: 'bk1A23',
    title: 'Harry Potter and the Sorcerer’s Stone',
    price: 99,
    imgUrl: 'imgs/harry-potter-1.jpg',
    rating: 4,
  },
  {
    id: 'bk2B45',
    title: 'To Kill a Mockingbird',
    price: 85,
    imgUrl: 'imgs/to-kill-a-mockingbird.jpg',
    rating: 1,
  },
  {
    id: 'bk3C67',
    title: '1984',
    price: 75,
    imgUrl: 'imgs/1984.jpg',
    rating: 2,
  },
  {
    id: 'bk4D89',
    title: 'The Great Gatsby',
    price: 80,
    imgUrl: 'imgs/great-gatsby.jpg',
    rating: 3,
  },
  {
    id: 'bk5E10',
    title: 'The Hobbit',
    price: 95,
    imgUrl: 'imgs/the-hobbit.jpg',
    rating: 2,
  },
]

fetchBooks()


function getBooks(options = {}) {
  const filterBy = options.filterBy
  const sortBy = options.sortBy
  const page = options.page
  
  var allBooks = _filter(filterBy)

  if (sortBy.sortField === 'title') allBooks.sort((book1, book2) => book1.title.localeCompare(book2.title) * sortBy.sortDir)
  else if (sortBy.sortField === 'rating') allBooks.sort((book1, book2) => (book1.rating - book2.rating) * sortBy.sortDir)
  else if (sortBy.sortField === 'price') allBooks.sort((book1, book2) => (book1.price - book2.price) * sortBy.sortDir)

  var booksIds = page.idx * page.size

  return allBooks.slice(booksIds, booksIds + page.size)
}

function getBook(bookId) {
  return gBooks.find(book => book.id === bookId)
}

function removeBook(bookId) {
  const bookIdx = gBooks.findIndex(book => book.id === bookId)

  gBooks.splice(bookIdx, 1)
  saveBooks()
}

function updateBook(currBookId, newBook = {}) {
  const currBook = getBook(currBookId)

  if (newBook.title) currBook.title = newBook.title
  if (newBook.price) currBook.price = newBook.price
  if (newBook.rating) currBook.rating = newBook.rating
  if (newBook.imageUrl) currBook.imgUrl = newBook.imageUrl

  saveBooks()
}

function addBook(newBook = {}) {

  const newBookObj = {
    id: generateId(),
    title: newBook.title,
    price: newBook.price,
    rating: newBook.rating,
    imgUrl: newBook.imgUrl,  
  }

  gBooks.unshift(newBookObj)
  saveBooks()
}

function fetchBooks() {
  const booksLoc = localStorage.getItem(STORAGE_KEY)

  if (booksLoc && booksLoc.length > 1) gBooks = JSON.parse(booksLoc)
  else {
    gBooks = demoBooks
    saveBooks()
  }
}

function saveBooks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gBooks))
}

function calculateStats() {

  return gBooks.reduce((counters, book) => {
    if (book.price > 200) counters.expensive++
    else if (book.price >= 80) counters.average++
    else counters.cheap++
    return counters
  }, { expensive: 0, average: 0, cheap: 0 })
}

function getLastPageIdx(filterBy, pageSize) {
    const length = _filter(filterBy).length
    return Math.ceil(length / pageSize) - 1
}

function _filter(filterBy = {}) {
  var allBooks = [...gBooks]
  
  if (filterBy.title) allBooks = allBooks.filter(book => book.title.toLowerCase().includes(filterBy.title.toLowerCase()))
  if (filterBy.minRating) allBooks = allBooks.filter(book => book.rating >= filterBy.minRating)

  return allBooks
}