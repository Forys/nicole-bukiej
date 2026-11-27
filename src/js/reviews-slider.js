document.addEventListener("DOMContentLoaded", () => {
  const reviewDotsContainer = document.getElementById("review-dots");
  const reviewTrack = document.querySelector(".nicole-slider-track");
  const prevBtn = document.querySelector(".slider-arrow-prev");
  const nextBtn = document.querySelector(".slider-arrow-next");

  if (!reviewTrack) return;

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      reviewTrack.scrollBy({ left: -350, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      reviewTrack.scrollBy({ left: 350, behavior: "smooth" });
    });
  }

  if (!reviewDotsContainer) return;

  const cards = reviewTrack.querySelectorAll(".nicole-slider-item");

  cards.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("review-dot");
    if (index === 0) dot.classList.add("is-active");
    dot.dataset.index = String(index);
    reviewDotsContainer.appendChild(dot);

    dot.addEventListener("click", () => {
      cards[index].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
  });

  const dots = reviewDotsContainer.querySelectorAll(".review-dot");
  reviewTrack.addEventListener(
    "scroll",
    () => {
      const scrollLeft = reviewTrack.scrollLeft;
      cards.forEach((card, index) => {
        const cardLeft = card.offsetLeft - reviewTrack.offsetLeft;
        if (Math.abs(scrollLeft - cardLeft) < card.offsetWidth / 2) {
          dots.forEach((d) => d.classList.remove("is-active", "active"));
          if (dots[index]) dots[index].classList.add("is-active");
        }
      });
    },
    { passive: true }
  );
});
