// ===========================================
// Validation Example


function validateReader(reader) {

  const name = reader.name.trim();
  const email = reader.email.trim().toLowerCase();

  if (!name) {
    throw new Error("Reader name is required");
  }

  if (!email.includes("@")) {
    throw new Error("Invalid email");
  }

  return {
    name,
    email
  };

}

try {

  const reader = validateReader({

    name: "  Ali  ",
    email: "ALI@EXAMPLE.COM"

  });

  console.log(reader);

}
catch (error) {

  console.log(error.message);

}