let books = [];  // This is the array for contain the books

// Function for create the visualization of the books in the page
const plantilla = (titulo, autor, anio, descripcion, imagenURL, pdf) => {
  const bookDiv = document.createElement("div");
  bookDiv.classList.add("book");

  const img = document.createElement("img");
  img.classList.add("book__img");
  img.src = imagenURL;
  img.alt = titulo;

  const h3 = document.createElement("h3");
  h3.textContent = titulo;

  const h4Autor = document.createElement("h4");
  h4Autor.textContent = `Autor: ${autor}`;

  const h4Anio = document.createElement("h4");
  h4Anio.textContent = `Año: ${anio}`;

  const p = document.createElement("p");
  p.textContent = descripcion;

  bookDiv.appendChild(img);
  bookDiv.appendChild(h3);
  bookDiv.appendChild(h4Autor);
  bookDiv.appendChild(h4Anio);
  bookDiv.appendChild(p);
  

  bookDiv.addEventListener('click',()=>{  // Event for each book to open its pdf
    window.open(pdf);
  });

  document.querySelector("#books-container").appendChild(bookDiv);
};

const dataBooks = async () => { //Funtion for get data of data.json, fill the array books
  let pet = await fetch("./data.json");
  let res = await pet.json();

  books = res;

  renderBooks(books);
};

const renderBooks = (booksArray) => {  //Function for display the books in the page
  const container = document.querySelector("#books-container");
  container.innerHTML = ""; // Clean before displaying
  booksArray.forEach((element) => {
    plantilla(
      element.nombre,
      element.autor,
      element.anio_de_lanzamiento,
      element.descripción,
      element.imagen,
      element.pdf
    );
  });
};

dataBooks();

const filterSelect = document.querySelector("#filter"); 

filterSelect.addEventListener("change", () => {  // Function to use the book filter
  const value = filterSelect.value; 
  const text = filterSelect.options[filterSelect.selectedIndex].text; 
  

  if (value === "0") {
    
    renderBooks(books);
  } else {
    
    const filtered = books.filter(
      (book) =>
        book.categoría && book.categoría.toLowerCase() === text.toLowerCase()
    );
    renderBooks(filtered);
  }
});
