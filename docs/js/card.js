const toggleBtn = document.getElementById("toggle-btn");
const card = document.getElementById("donation-card");
const categoryText = card.querySelector(".category-text");

toggleBtn.addEventListener("click", () => {
  const isDonez = card.classList.toggle("donez");
  card.classList.toggle("caut", !isDonez);
  categoryText.textContent = isDonez ? "DONEZ" : "CAUT";
});
