\
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
let width = 0, height = 0;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(115, Math.floor(width * height / 8500)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.35 + .25,
    a: Math.random() * .55 + .15,
    speed: Math.random() * .006 + .002,
    phase: Math.random() * Math.PI * 2
  }));
}
function draw(time = 0) {
  ctx.clearRect(0, 0, width, height);
  for (const s of stars) {
    const alpha = s.a * (.65 + .35 * Math.sin(time * s.speed + s.phase));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(225, 213, 255, ${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(draw);
}
window.addEventListener("resize", resize);
resize();
requestAnimationFrame(draw);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 4, 3) * 100}ms`;
  observer.observe(el);
});
