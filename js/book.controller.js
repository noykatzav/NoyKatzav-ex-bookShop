'use strict'

function onInit() {
    renderBooks()
}

function renderBooks() {
    console.log('Let`s render books table')

    const books = getBooks()

    const booksHtmls = books.map(book => `<tr class="book book${book.id}">
                    <td>${book.title}</td>
                    <td>${book.price}</td>
                    <td>                        
                        <button onclick="onReadBook('${book.id}')">Read</button>
                        <button onclick="onUpdateBook('${book.id}')">Update</button>
                        <button onclick="onRemoveBook('${book.id}')">Delete</button>
                    </td>                
                </tr>`)

    const elBooksTable = document.querySelector('tbody')
    elBooksTable.innerHTML = booksHtmls.join('')
}


function onReadBook(bookId) {
    console.log('read')
}

function onUpdateBook(bookId) {
    const newPrice = +prompt('Please enter the new price')
    
    updatePrice(bookId, newPrice)

    renderBooks()
}

function onRemoveBook(bookId) {
    removeBook(bookId)

    renderBooks()
}