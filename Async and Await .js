// ===========================================
// Async and Await Example
// ===========================================

const books = [

  { id: 1, title: "JavaScript" },
  { id: 2, title: "Node.js" }

];

function getBook(id) {

  return new Promise((resolve, reject) => {

    setTimeout(() => {

      const book = books.find(book => book.id === id);

      if (!book) {

        reject(new Error("Book not found"));

      } else {

        resolve(book);

      }

    }, 1000);

  });

}

async function borrowBook(id) {

  try {

    const book = await getBook(id);

    console.log("Book borrowed:", book);

  }
  catch (error) {

    console.log(error.message);

  }

}

borrowBook(1);