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