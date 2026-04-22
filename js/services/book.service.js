'use strict'


const gBooks = [
  {
    id: 'bk6F21',
    title: 'The Girl with the Dragon Tattoo',
    price: 110,
    imgUrl: 'dragon-tattoo.jpg',
  },
  {
    id: 'bk7G32',
    title: 'Gone Girl',
    price: 105,
    imgUrl: 'gone-girl.jpg',
  },
  {
    id: 'bk8H43',
    title: 'The Da Vinci Code',
    price: 95,
    imgUrl: 'da-vinci-code.jpg',
  },
  {
    id: 'bk9I54',
    title: 'Fight Club',
    price: 90,
    imgUrl: 'fight-club.jpg',
  },
  {
    id: 'bk10J65',
    title: 'The Hunger Games',
    price: 100,
    imgUrl: 'hunger-games.jpg',
  },
  {
    id: 'bk1A23',
    title: 'Harry Potter and the Sorcerer’s Stone',
    price: 99,
    imgUrl: 'harry-potter-1.jpg',
  },
  {
    id: 'bk2B45',
    title: 'To Kill a Mockingbird',
    price: 85,
    imgUrl: 'to-kill-a-mockingbird.jpg',
  },
  {
    id: 'bk3C67',
    title: '1984',
    price: 75,
    imgUrl: '1984.jpg',
  },
  {
    id: 'bk4D89',
    title: 'The Great Gatsby',
    price: 80,
    imgUrl: 'great-gatsby.jpg',
  },
  {
    id: 'bk5E10',
    title: 'The Hobbit',
    price: 95,
    imgUrl: 'the-hobbit.jpg',
  },
]

function getBooks() {
  return gBooks
}

function getBook(bookId) {
  return gBooks.find(book => book.id === bookId)
}

function removeBook(bookId) {
  const bookIdx = gBooks.findIndex(book => book.id === bookId)

  gBooks.splice(bookIdx, 1)
}

function updatePrice(bookId, newPrice) {
  const currBook = getBook(bookId)

  currBook.price = newPrice
}

function addBook(newTitle, newPrice) {

  const newBook = {
    id: generateId(),
    title: newTitle,
    price: newPrice,
  }

  gBooks.push(newBook)
}