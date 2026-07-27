// ===========================================
// Promise Example


const books = [
  { id: 1, title: "JavaScript" },
  { id: 2, title: "Node.js" },
];

function getBook(id) {

  return new Promise((resolve, reject) => {

    setTimeout(() => {

      const book = books.find(book => book.id === id);

      if (!book) {
        reject("Book not found");
      } else {
        resolve(book);
      }

    }, 1000);

  });

}

getBook(2)
.then(book => {

  console.log(book);

})
.catch(error => {

  console.log(error);

});