const openButton = document.getElementById("openBtn");
const letter = document.getElementById("letter");

openButton.addEventListener("click", () => {
  letter.classList.remove("hidden");
  openButton.hidden = true;
  letter.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
