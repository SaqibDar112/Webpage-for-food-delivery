const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const track = document.getElementById("carousel-track");

const cards = track ? track.querySelectorAll(".food-card") : [];

let currentIndex = 0;

function getStep() {
  const first = track && track.querySelector(".food-card");
  if (!first) return 0;
  const styles = getComputedStyle(track);
  const gap = parseFloat(styles.columnGap || styles.gap || "0") || 0;
  const w = first.offsetWidth;
  return Math.round(w + gap);
}

function updateSelectedCard() {
  cards.forEach((card, i) => card.classList.toggle("hovered", i === currentIndex));
}
updateSelectedCard();

nextBtn.addEventListener("click", () => {
  const step = getStep();
  track.scrollBy({ left: step, behavior: "smooth" });
  if (currentIndex < cards.length - 1) currentIndex++;
  updateSelectedCard();
});

prevBtn.addEventListener("click", () => {
  const step = getStep();
  track.scrollBy({ left: -step, behavior: "smooth" });
  if (currentIndex > 0) currentIndex--;
  updateSelectedCard();
});




const video = document.getElementById('serviceVideo');
const playOverlay = document.getElementById('playOverlay');

function updateOverlay() {
  playOverlay.classList.toggle('is-hidden', !video.paused && !video.ended);
}

function toggleVideo() {
  if (video.paused) video.play(); else video.pause();
}

playOverlay.addEventListener('click', toggleVideo);
video.addEventListener('click', toggleVideo);

video.addEventListener('play', updateOverlay);
video.addEventListener('pause', updateOverlay);
video.addEventListener('ended', () => { updateOverlay(); });

updateOverlay();



document.querySelector(".contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! Your request has been submitted.");
  this.reset();
});


const modal = document.getElementById("requestDishModal");
const requestBtn = document.getElementById("requestDishBtn");
const cancelBtn = document.getElementById("cancelBtn");
const requestForm = document.getElementById("requestDishForm");


requestBtn.addEventListener("click", () => {
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
});

const closeModal = () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

cancelBtn.addEventListener("click", closeModal);

requestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Your dish request has been submitted!");
  closeModal();
});
