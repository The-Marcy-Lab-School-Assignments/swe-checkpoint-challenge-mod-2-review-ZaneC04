// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    isAvailable = true;

    constructor(title, author, isbn) {
        this.title = title
        this.author = author
        this.isbn = isbn
    }

}

class Library {
    #books = [];
    #checkedOut = []
    constructor(name) {
        this.name = name
    }

    get books() {
        return [...this.#books]
    }

    get checkedOut() {
        return [...this.#checkedOut]
    }

    addBook(book) {
        this.#books.push(book)
    }

    checkoutBook(title) {
        const index = this.#books.findIndex(book => book.title === title)
        if (index !== -1) {
            this.#checkedOut.push(...this.#books.splice(index, 1))
            this.#checkedOut[this.#checkedOut.length - 1].isAvailable = false
            return true
        }
        return false
    }

    returnBook(title) {
        const index = this.#checkedOut.findIndex(book => book.title === title)
        if (index !== -1) {
            this.#books.push(...this.#checkedOut.splice(index, 1))
            this.#books[this.#books.length - 1].isAvailable = true
            return true
        }
        return false
    }
}


module.exports = { Book, Library };
