const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".project-card");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selected = filter.dataset.filter;

    filters.forEach((item) => item.classList.remove("is-active"));
    filter.classList.add("is-active");

    cards.forEach((card) => {
      const shouldShow = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
