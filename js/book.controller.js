'use strict'
var gQueryOptions = {
    filterBy: {title: '', minRating: 0},
    sortBy: { sortField: '', sortDir: 1 },
    page: { idx: 0, size: 5 }
}

var gCurrBook = {}


function onInit() {
    readQueryParams()
    renderBooks()
}

function renderBooks() {
    var books = getBooks(gQueryOptions)

    const booksHtmls = books.map(book => `
        <tr class="book book${book.id}">
            <td class="title">${book.title || ''}</td>
            <td class="rating">${book.rating || ''}</td>
            <td class="price">${book.price || ''} ₪</td>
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

function renderPageNum() {
    const elPageNum = document.querySelector(".page-num")
    elPageNum.innerText = gQueryOptions.page.idx + 1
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

    gCurrBook = getBook(bookId)

    renderBookEditModal(gCurrBook)
    showBookEditModal()
}

function onRemoveBook(bookId) {
    removeBook(bookId)
    renderBooks()

    showSuccessModal('Book deleted successfully!')
}

function onAddBook() {
    renderBookEditModal()
    showBookEditModal()
}

function onSaveBook() {
    const titleVal = document.querySelector(".book-edit-modal form .book-title").value
    const priceVal = document.querySelector(".book-edit-modal form .book-price").value
    const ratingVal = document.querySelector(".book-edit-modal form .book-rating").value
    const imageVal = document.querySelector(".book-edit-modal form .book-image").value

    if (gCurrBook && gCurrBook.id) { 
        updateBook(gCurrBook.id, {title: titleVal, price: priceVal, rating: ratingVal, imgUrl: imageVal})
        renderBooks()

        showSuccessModal('Book saved successfully!')
        
        gCurrBook = {}
    } else {
        addBook({title: titleVal, price: priceVal, rating: ratingVal, imgUrl: imageVal})
        renderBooks()
        
        if (!titleVal || !priceVal || !ratingVal || !imageVal) {
            showSuccessModal('Your book was added! Note: some details are missing - you can update them anytime')
            return
        }
        
        showSuccessModal('Book added successfully!')
    }
}

function onFilters() {
    const titleFilterVal = document.querySelector(".title-filter").value
    const ratingFilterVal = document.querySelector(".rating-filter").value
    
    gQueryOptions.filterBy = {
        title: titleFilterVal, 
        minRating: +ratingFilterVal
    }

    setQueryParams()
    renderBooks()
}

function onClearFilters() {
    const elTitleFilter = document.querySelector(".title-filter")
    const elRatingFilter = document.querySelector(".rating-filter")

    elTitleFilter.value = ''
    elRatingFilter.value = ''
    
    gQueryOptions.filterBy = {title: '', minRating: 0}
    gQueryOptions.page.idx = 0
    
    setQueryParams()
    renderBooks()
    renderPageNum()
}

function onSort() {
    const elSortFieldVal = document.querySelector(".sort-field")
    const elSortDir = document.querySelector('input[name="sort-dir"]:checked')
    
    gQueryOptions.sortBy = {
        sortField: elSortFieldVal.value, 
        sortDir: +elSortDir.value
    }

    setQueryParams()
    renderBooks()
}

function onNextPage() {
    const lastPageIdx = getLastPageIdx(gQueryOptions.filterBy, gQueryOptions.page.size)

    if (gQueryOptions.page.idx + 1 > lastPageIdx) gQueryOptions.page.idx = 0
    else gQueryOptions.page.idx++ 
    
    setQueryParams()
    renderBooks()
    renderPageNum()
}

function onPrevPage() {
    const lastPageIdx = getLastPageIdx(gQueryOptions.filterBy, gQueryOptions.page.size)
    
    if (gQueryOptions.page.idx - 1 < 0) gQueryOptions.page.idx = lastPageIdx
    else gQueryOptions.page.idx--

    setQueryParams()
    renderBooks()
    renderPageNum()
}

function showDetailsModal() {
    document.querySelector(".details-modal").showModal()
}

function showBookEditModal() {
    document.querySelector(".book-edit-modal").showModal()
}

function onCloseBookEditModal() {
    document.querySelector('.book-edit-modal').close()
}

function renderBookEditModal(book = {}) { 
    const elModalHeader = document.querySelector(".book-edit-modal form h2")
    
    const elModalTitle = document.querySelector(".book-edit-modal form .book-title")
    const elModalPrice = document.querySelector(".book-edit-modal form .book-price")
    const elModalRating = document.querySelector(".book-edit-modal form .book-rating")
    const elModalImgUrl = document.querySelector(".book-edit-modal form .book-image")
    const elModalImg = document.querySelector(".book-edit-modal form img")

    elModalImg.style.height = ''
    
    if (book && book.id) {
        elModalHeader.innerText = 'Edit Book'
        
        if (book.imgUrl) elModalImg.style.height = '350px'
    } else elModalHeader.innerText = 'Add Book'

    elModalTitle.value = book.title || ''
    elModalPrice.value = book.price || ''
    elModalRating.value = book.rating || ''
    elModalImgUrl.value = book.imgUrl || ''
    elModalImg.src = book.imgUrl || ''

}

function showSuccessModal(txt) {
    const elModal = document.querySelector(".success-modal")
    elModal.innerText =  '✅ ' + txt

    elModal.showModal()

    setTimeout(() => {
    elModal.close()
    }, 2000)
}

function showFailureModal(txt) {
    const elModal = document.querySelector(".failure-modal")
    elModal.innerText =  '❗️ ' + txt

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


// Query Params

function readQueryParams() {
    const queryParams = new URLSearchParams(window.location.search)
    
    gQueryOptions.filterBy = {
        title: queryParams.get('title'),
        minRating: +queryParams.get('minRating')
    }

     if (queryParams.get('sortField')) {
        const prop = queryParams.get('sortField')
        const dir = queryParams.get('sortDir')

        gQueryOptions.sortBy.sortField = prop
        gQueryOptions.sortBy.sortDir = dir
    }
    
    if (queryParams.get('pageIdx')) {
        gQueryOptions.page.idx = +queryParams.get('pageIdx')
        gQueryOptions.page.size = +queryParams.get('pageSize')
    }

    renderQueryParams()
}

function renderQueryParams() {
   
    document.querySelector('.title-filter').value = gQueryOptions.filterBy.title
    document.querySelector('.rating-filter').value = gQueryOptions.filterBy.minRating

    const sortField = gQueryOptions.sortBy.sortField
    const sortDir = +gQueryOptions.sortBy.sortDir

    document.querySelector('.sort-field').value = sortField || ''
    document.querySelector(`input[name="sort-dir"][value="${sortDir}"]`).checked = true

    renderPageNum()
}

function setQueryParams() {
    const queryParams = new URLSearchParams()

    queryParams.set('title', gQueryOptions.filterBy.title)
    queryParams.set('minRating', gQueryOptions.filterBy.minRating)

    if (gQueryOptions.sortBy.sortField) {
        queryParams.set('sortField', gQueryOptions.sortBy.sortField)
        queryParams.set('sortDir', gQueryOptions.sortBy.sortDir)
    }

    if (gQueryOptions.page) {
        queryParams.set('pageIdx', gQueryOptions.page.idx)
        queryParams.set('pageSize', gQueryOptions.page.size)
    }


    const newUrl = 
        window.location.protocol + "//" + 
        window.location.host + 
        window.location.pathname + '?' + queryParams.toString()

    window.history.pushState({ path: newUrl }, '', newUrl)
}