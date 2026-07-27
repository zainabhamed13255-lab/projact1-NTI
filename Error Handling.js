// ===========================================
// Error Handling Example
// ===========================================

const book = {

  title: "JavaScript",
  availableCopies: 0

};

function checkBook(book) {

  if (book.availableCopies <= 0) {

    throw new Error("No copies available");

  }

  return "Book is available";

}

try {

  console.log(checkBook(book));

}
catch (error) {

  console.log(error.message);

}