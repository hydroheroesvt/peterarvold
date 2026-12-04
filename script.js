// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav style on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Subtle fade-in on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Interactive timeline: expand/collapse cards
const tlItems = document.querySelectorAll(".tl-item");
tlItems.forEach((item) => {
  const trigger = item.querySelector(".tl-trigger");
  trigger.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });
});

// Interactive timeline: category filters
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    let firstVisible = null;
    tlItems.forEach((item) => {
      const match = filter === "all" || item.dataset.cat === filter;
      item.classList.toggle("hidden", !match);
      if (match && !firstVisible) firstVisible = item;
    });
    // Ensure at least the first visible item is expanded when filtering
    if (filter !== "all" && firstVisible) {
      firstVisible.classList.add("open");
      firstVisible.querySelector(".tl-trigger").setAttribute("aria-expanded", "true");
    }
    updateTimelineProgress();
  });
});

// Interactive timeline: scroll progress bar
const timeline = document.getElementById("timeline");
const tlProgress = document.getElementById("tlProgress");
function updateTimelineProgress() {
  if (!timeline || !tlProgress) return;
  const rect = timeline.getBoundingClientRect();
  const viewH = window.innerHeight;
  const pct = Math.min(1, Math.max(0, (viewH * 0.6 - rect.top) / rect.height));
  tlProgress.style.height = `${pct * 100}%`;
}
window.addEventListener("scroll", updateTimelineProgress, { passive: true });
window.addEventListener("resize", updateTimelineProgress, { passive: true });
updateTimelineProgress();
