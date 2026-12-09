let thumbnails = [
  {
    "id": 1,
    "name": "Men's T-Shirts",
    "slug": "mens-tshirts",
    "image": "assets/typography-t-shirt-design-service.png"
  },
  {
    "id": 2,
    "name": "Women's T-Shirts",
    "slug": "womens-tshirts",
    "image": "assets/Camiseta-mujer.webp"
  },
  {
    "id": 3,
    "name": "Oversized T-Shirts",
    "slug": "oversized-tshirts",
    "image": "assets/oversized.webp"
  },
  {
    "id": 4,
    "name": "Polo T-Shirts",
    "slug": "polo-tshirts",
    "image": "assets/polo.webp"
  },
  {
    "id": 5,
    "name": "Hoodies",
    "slug": "hoodies",
    "image": "assets/hoodies.webp"
  },
  {
   "id" : 6,
   "name" : "Sweatshirts",
   "slug": "sweatshirts",
   "image" : "assets/Sweatshirt.webp"
  }
]

//! FETCHING CATEGORIES

let categoryItems = document.querySelector("#category-items")
function fetchingCategory() {
    thumbnails.map((category) => {
        categoryItems.innerHTML += `
        <div class="category-card">
            <div class="category-img">
                <img src="${category.image}" alt="${category.slug}">
            </div>
            <p class="category-name">${category.name}</p>
        </div>
        `
    })
}
fetchingCategory()

//! adding events
let categoryCards = document.querySelectorAll(".category-card");
categoryCards.forEach((card) => {
    card.addEventListener("click", async () => {
        let categoryName = card.querySelector(".category-img img").alt;
        sessionStorage.setItem("clickedCategory", categoryName);
        await fetchingIndividualCategoryData()
        location.assign(`./shop.html`);
    })
})
//! fetching individual

async function fetchingIndividualCategoryData() {
    let categoryName = sessionStorage.getItem("clickedCategory");
    let response = await fetch(`http://localhost:3001/products/?category=${categoryName}`)
    let data = await response.json()
    localStorage.setItem("clickedCategoryData",JSON.stringify(data))
}


//! FETCHING DROPDOWN

let dropDown  = document.querySelector(".dropdown")
dropDown.addEventListener("click",(e) => {
  if (e.target.tagName !== "A") return;
  e.preventDefault()
  productName = e.target.dataset.category
  sessionStorage.setItem("clickedCategory",productName)
  fetchingIndividualCategoryData()
  location.assign(`./shop.html`)
})