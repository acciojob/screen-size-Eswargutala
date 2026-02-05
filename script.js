function updateSize() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  document.querySelector("#sizeInfo h1").textContent = `Width: ${width} and Height: ${height}`;
}

updateSize();
window.addEventListener("resize", updateSize);