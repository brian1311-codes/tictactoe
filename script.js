// const Gameboard = (() => {

//     const board = ["", "", "", "", "", "", "", "", ""]; 

//     return{

//     }


// })();


const Library = (() => {
    const books = [];

    return {
        addBook: function(title, author, pages) {
            books.push({
                title: title,
                author: author,
                pages: pages
            });
        },

        getBooks: function() {
            return [...books];
        },

        removeBook: function(title) {
            const index = books.findIndex(book => book.title === title);

            if (index !== -1) {
                books.splice(index, 1);
            }
        },

        getBookCount : function () {
            return books.length;
        },

        getBookBYTitle : function(title){
            const titleBook = books.find(book => book.title === title);

            return titleBook;
        },

        updateBookPage : function(title, newPages){
            const bookPage = books.find(book => book.title === title);
             if(bookPage){
                bookPage.pages = newPages;
                return true;
             } else {
                console.log("Couldn't update. Book unavailable.")
                return false;
             }
        }
}})();

Library.addBook("Harry Potter", "J.K. Rowling", 400);
Library.addBook("The Hobbit", "J.R.R. Tolkien", 310);
Library.addBook("Atomic Habits", "James Clear", 320);

const myBooks = Library.getBooks();

myBooks[0].pages = 500;

myBooks.push({
    title: "Clean Code",
    author: "Robert Martin",
    pages: 450
});

Library.removeBook("The Hobbit");

Library.getBookCount();

console.log(Library.getBookBYTitle("Harry Potter"));
console.log(Library.getBookBYTitle("The Hobbit"));
console.log(Library.updateBookPage("Harry Potter", 700));
console.log(Library.getBookBYTitle("Harry Potter"));

