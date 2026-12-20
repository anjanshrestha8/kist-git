// Giant phase banner: filled text, then outlined text, repeating (moves with scroll)
document.querySelectorAll(".marquee").forEach((bar) => {
  const text = bar.dataset.text;
  let html = "";
  for (let i = 0; i < 8; i++) html += `<span class="${i % 2 ? "o" : ""}">${text}</span>`;
  bar.querySelector(".track").innerHTML = html + html; // doubled for a seamless loop
});

// Hero title grows as you scroll
const hero = document.querySelector(".hero");
const stack = document.querySelector(".title-stack");
const START = 11.2, END = 15.4; // font-size in vw

function growTitle() {
  const range = hero.offsetHeight - window.innerHeight;
  const p = Math.min(Math.max(-hero.getBoundingClientRect().top / range, 0), 1);
  stack.style.setProperty("--size", (START + (END - START) * p) + "vw");
}
window.addEventListener("scroll", growTitle, { passive: true });
window.addEventListener("resize", growTitle);
growTitle();

// Banners move with the scroll in opposite directions:
// PHASE ONE slides right and PHASE TWO slides left when scrolling down (reversed when scrolling up)
const banners = [...document.querySelectorAll(".marquee")].map((bar) => ({
  track: bar.querySelector(".track"),
  dir: bar.closest(".phase").classList.contains("one") ? 1 : -1, // 1 = right, -1 = left
}));
const SPEED = 0.3; // pixels of banner movement per pixel scrolled

function moveBanners() {
  banners.forEach(({ track, dir }) => {
    const loop = track.scrollWidth / 2; // one full copy of the text
    const rect = track.parentElement.getBoundingClientRect();
    const travelled = (window.innerHeight - rect.top) * SPEED; // grows as the banner scrolls up the screen
    const m = ((travelled % loop) + loop) % loop; // always between 0 and loop
    track.style.transform = `translateX(${dir === 1 ? m - loop : -m}px)`;
  });
}
window.addEventListener("scroll", moveBanners, { passive: true });
window.addEventListener("resize", moveBanners);
moveBanners();
