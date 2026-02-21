function colorsFunc() {
  const colors = document.querySelectorAll(".color-wrapper");
  colors.forEach((color) => {
    color.addEventListener("click", () => {
      colors.forEach((color) => {
        color.classList.remove("active");
      });
      color.classList.add("active");
    });
  });
}
export default colorsFunc();
