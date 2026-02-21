function sidebarFunc() {
  const btnOpenSidebar = document.querySelector("#btn-menu");
  const sidebar = document.querySelector("#sidebar");
  const sidebarClose = document.querySelector("#sidebarClose");

  btnOpenSidebar.addEventListener("click", () => {
    sidebar.style.left = "0";
    sidebar.style.zIndex = "2";
  });
  sidebarClose.addEventListener("click", () => {
    sidebar.style.left = "-100%";
  });
  document.addEventListener("click", (e) => {
    if (
      !e.composedPath().includes(sidebar) &&
      !e.composedPath().includes(btnOpenSidebar)
    ) {
      sidebar.style.left = "-100%";
    }
  });
}

function searchModalFunc() {
  const btnOpenSearch = document.querySelector(".toggle-button");
  const modalSearch = document.getElementsByClassName("modal-search");
  const modalSearchWrapper = document.getElementsByClassName("modal-wrapper");
  const modalSearchClose = document.getElementById("close-search");

  btnOpenSearch.addEventListener("click", () => {
    modalSearch[0].style.visibility = "visible";
    modalSearch[0].style.zIndex = "999";
    modalSearch[0].style.opacity = "1";
  });
  modalSearchClose.addEventListener("click", () => {
    modalSearch[0].style.visibility = "hidden";
    modalSearch[0].style.opacity = "0";
  });

  document.addEventListener("click", (e) => {
    if (
      !e.composedPath().includes(btnOpenSearch) &&
      !e.composedPath().includes(modalSearchWrapper[0])
    ) {
      modalSearch[0].style.visibility = "hidden";
      modalSearch[0].style.opacity = "0";
    }
  });
}

function headerFunc () {
    sidebarFunc();
    searchModalFunc();
}
export default headerFunc();