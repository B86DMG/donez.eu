// ---------- Lightbox ----------
const galleryImgs = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");
const prevBtn = document.querySelector(".lightbox .prev");
const nextBtn = document.querySelector(".lightbox .next");

let currentIndex = 0;

function showLightbox(index) {
  lightbox.style.display = "flex";
  lightboxImg.src = galleryImgs[index].src;
  currentIndex = index;
}

galleryImgs.forEach((img, index) => {
  img.addEventListener("click", () => showLightbox(index));
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + galleryImgs.length) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentIndex].src;
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentIndex].src;
});

// ---------- Rezervare ----------
const form = document.getElementById("detaliiForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Poți colecta date aici dacă vrei
  const selectedProducts = Array.from(
    form.querySelectorAll("input[name='produs']:checked")
  ).map((input) => input.value);
  const date = document.getElementById("pickup-date").value;
  const time = document.getElementById("pickup-time").value;
  const courier = document.getElementById("courier").checked;
  const comment = document.getElementById("comment").value;

  // Alert simplu (poți înlocui cu notificare custom)
  alert(
    "Cererea ta a fost trimisă cu succes!\nVei primi notificare pe email și în aplicație dacă răspunsul este pozitiv."
  );

  // Resetare formular
  form.reset();
});

// ---------- Checkbox "Toate" ----------
const checkboxes = form.querySelectorAll("input[name='produs']");
const toateOptiune = checkboxes[checkboxes.length - 1]; // ultima checkbox = Toate

toateOptiune.addEventListener("change", () => {
  const checked = toateOptiune.checked;
  checkboxes.forEach((cb, i) => {
    if (i < checkboxes.length - 1) cb.checked = checked;
  });
});
