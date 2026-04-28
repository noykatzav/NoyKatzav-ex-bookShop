'use strict'

function onInit() {
    fetchBooks()
    renderBooks()
}

function renderBooks(books=getBooks()) {

    const booksHtmls = books.map(book => `
        <tr class="book book${book.id}">
            <td class="title">${book.title}</td>
            <td class="rating">${book.rating}</td>
            <td class="price">${book.price} ₪</td>
            <td class="actions">                        
                <button onclick="onReadBook('${book.id}')">Read</button>
                <button onclick="onUpdateBook('${book.id}')">Update</button>
                <button onclick="onRemoveBook('${book.id}')">Delete</button>
            </td>                
        </tr>`)

    const elBooksTable = document.querySelector('tbody')
    elBooksTable.innerHTML = booksHtmls.join('')

    renderStats()
}


function onReadBook(bookId) {
    const currBook = getBook(bookId)
    
    var details = `${currBook.title}\n\n${currBook.price} ₪\n\nRating: ${currBook.rating}`

    if (currBook.imgUrl) details+= `\n\n<img src="${currBook.imgUrl}">`
    
    const elBookDetails = document.querySelector('pre')
    elBookDetails.innerHTML = details


    showDetailsModal()
}

function onUpdateBook(bookId) {
    const newPrice = +prompt('Please enter the new price')

    if (!newPrice) return
    
    updatePrice(bookId, newPrice)

    renderBooks()

    showSuccessModal('Book price updated successfully!')
}

function onRemoveBook(bookId) {
    removeBook(bookId)
    renderBooks()

    showSuccessModal('Book deleted successfully!')
}

function onAddBook() {
    const title = prompt('What`s the title of your book?')
    const price =  +prompt('What`s the price of your book?')

    if (!title || !price) {
        showFailureModal('Book title or price are empty')
        return
    }
    
    addBook(title, price)
    renderBooks()

    showSuccessModal('Book added successfully!')
}

function handleFilterInput(event) {
    const filterVal = event.target.value
    const filteredBooks = getBooks(filterVal)

    renderBooks(filteredBooks)
}

function onClearBooksFilter() {
    const filterInput = document.querySelector(".filter-input")
    filterInput.value = ''
    
    renderBooks()
}

function showDetailsModal() {
    const elModal = document.querySelector(".details-modal")

    elModal.showModal()
}

function showSuccessModal(txt) {
    const elModal = document.querySelector(".success-modal")
    elModal.innerText = txt + ' ✅'

    elModal.showModal()

    setTimeout(() => {
    elModal.close()
    }, 2000)
}

function showFailureModal(txt) {
    const elModal = document.querySelector(".failure-modal")
    elModal.innerText = txt + ' ❗️'

    elModal.showModal()

    setTimeout(() => {
    elModal.close()
    }, 2000)
}

function renderStats() {
    const elFooter = document.querySelector("footer")
    const bookCounters = calculateStats()
    const footerTxts = []

    footerTxts.push(`<b>Expensive:</b> ${bookCounters.expensive || 0}`)
    footerTxts.push(`<b>Average:</b> ${bookCounters.average || 0}`)
    footerTxts.push(`<b>Cheap</b>: ${bookCounters.cheap || 0}`)
    
    elFooter.innerHTML = footerTxts.join('  |  ')
}