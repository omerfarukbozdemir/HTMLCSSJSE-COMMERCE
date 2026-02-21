import Header from "./header.js";
import productsFunc from "./products.js";
import searchFunc from "./search.js";

/* --------------------------------------------------------------- */

/* ----------------------------------------------------------------- */

/* ------------------------------------------------------------------ */

async function getData() {
  const photos = await fetch("/js/data.json");
  const data = await photos.json();

  data ? localStorage.setItem("products", JSON.stringify(data)) : [];
  productsFunc(data );
  searchFunc(data);
}
getData();

const cartItems = document.querySelector(".header-cart-count");

cartItems.innerHTML = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart")).length
  : "0";

const modal = document.querySelector(".modal-dialog");
const modalContent = document.querySelector(".modal-content");
const closeBtn = document.querySelector(".modal-close");
setTimeout(() => {
  modal.classList.add("show");
}, 2000);

closeBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});
document.addEventListener("click", (e) => {
  if (!e.composedPath().includes(modalContent)) {
    modal.classList.remove("show");
  }
});
