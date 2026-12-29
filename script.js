// script.js - video buttons and the "back to top" arrow.
// You don't need to change anything here when you add a project.

// Videos: play only while they are on screen, click to pause, music note for sound.
const onScreen = new IntersectionObserver((entries) => {
  for (const { target: box, isIntersecting } of entries) {
    const video = box.querySelector("video");
    if (isIntersecting && !box.classList.contains("paused")) video.play().catch(() => {});
    else video.pause();
  }
}, { rootMargin: "200px" });

document.querySelectorAll(".video").forEach((box) => {
  const video = box.querySelector("video");
  video.muted = true;

  const play = document.createElement("button");
  play.className = "play";
  play.setAttribute("aria-label", "Play or pause video");

  const sound = document.createElement("button");
  sound.className = "sound";
  sound.setAttribute("aria-label", "Turn sound on or off");

  box.append(play, sound);

  box.addEventListener("click", () => {
    const paused = box.classList.toggle("paused");
    if (paused) video.pause();
    else video.play().catch(() => {});
  });

  sound.addEventListener("click", (event) => {
    event.stopPropagation(); // don't pause the video as well
    video.muted = !video.muted;
    box.classList.toggle("sound-on", !video.muted);
  });

  onScreen.observe(box);
});

// Back to top arrow (phones): shows while scrolling, hides after a moment.
const toTop = document.querySelector(".to-top");
let hideTimer;
addEventListener("scroll", () => {
  toTop.classList.toggle("show", scrollY > innerHeight);
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toTop.classList.remove("show"), 2000);
}, { passive: true });
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
