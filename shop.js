
//! RENDERING PRODUCTS
let allProducts = [];

async function renderingAllProducts() {
  let response = await fetch("http://localhost:3001/products");
  let data = await response.json();
  allProducts = data; 
  fetchingProducts(allProducts); 
  applyCategoryFromStorage(); 
  radioButtonFiltering()
}
renderingAllProducts();


//! FETCHING / RENDERING PRODUCTS (now accepts a list so we can reuse it for filtering)
function fetchingProducts(productList) {
  let productLength = document.querySelector("#header-two>p");
  let rightSide = document.querySelector("#right-side");
  productLength.innerHTML = `${productList.length} PRODUCTS`;
  rightSide.innerHTML = "";
  productList.forEach((product) => {
    rightSide.innerHTML += `
      <div id="product-card">
        <aside id="img-content">
          <img src="${product.image}" alt="${product.name}">
        </aside>
        <aside id="product-content">
          <h3>${product.name}</h3>
          <p id="p1">₹${product.price}</p>
          <p id="p2">₹${product.discount}</p>
          <p id="p3">₹${product.originalPrice}</p>
          <p id="p4">RATING ${product.rating}</p>
          <p id="p5">REVIEWS ${product.reviews}</p>
        </aside>
      </div>
    `;
  });
}


//! CATEGORY FILTERING
function radioButtonFiltering() {
  let radioButtons = document.querySelectorAll('input[name="category"]');
  radioButtons.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    let selectedValue = e.target.value;
    applyingEventRadio(selectedValue);
  });
});
}


function applyingEventRadio(selectedValue) {
  let filtered;
  if (selectedValue === "products") {
    filtered = allProducts;
  } else {
    filtered = allProducts.filter((product) => product.category === selectedValue);
  }
  fetchingProducts(filtered);
}


//! READ CATEGORY FROM SESSIONSTORAGE (coming from home page)
function applyCategoryFromStorage() {
  let categoryFromStorage = sessionStorage.getItem("clickedCategory");
  if (categoryFromStorage) {
    let matchingRadio = document.querySelector(
      `input[name="category"][value="${categoryFromStorage}"]`
    );
    if (matchingRadio) {
      matchingRadio.checked = true;
    }
    applyingEventRadio(categoryFromStorage);
    sessionStorage.removeItem("clickedCategory")
    localStorage.removeItem("clickedCategoryData")
  } else {
    let defaultRadio = document.querySelector('input[name="category"][value="products"]');
    if (defaultRadio) {
      defaultRadio.checked = true;
    }
    fetchingProducts(allProducts);
  }
}

//! FETCHING CATEGORIES DROPDOWN
let dropdown = document.querySelector(".dropdown-menu");
dropdown.addEventListener("click", (e) => {
    e.preventDefault();
    if (e.target.tagName !== "A") return;
    let category = e.target.dataset.category;
    document.querySelector(
        `input[name="category"][value="${category}"]`
    ).checked = true;
    applyingEventRadio(category);
});









// let mensTshirts = document.querySelector("#MensTshirts")
      // let womensTshirts = document.querySelector("#WomensTshirts")
      // let hoodies = document.querySelector("#Hoodies")
      // let oversized = document.querySelector("#Oversized")
      // let poloTshirts = document.querySelector("#Polo")
      // let sweatshirts = document.querySelector("#SweatShirts")
      // console.log(mensTshirts)