// ===========================================
// Callback Example
// Library System

const books = [
  { id: 1, title: "JavaScript", available: true },
  { id: 2, title: "Node.js", available: false },
];

function findBookById(id, callback) {
  setTimeout(() => {

    const book = books.find(book => book.id === id);

    if (!book) {
      callback(new Error("Book not found"));
      return;
    }

    callback(null, book);

  }, 1000);
}

findBookById(1, (error, book) => {

  if (error) {
    console.log(error.message);
    return;
  }

  console.log(book);

});