
/* BRAWL FLOOD — MAIN SCRIPT */

document.addEventListener("DOMContentLoaded", () => {
  const snow = document.getElementById("snow");

  if (snow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 35; i++) {
      const flake = document.createElement("span");

      flake.textContent = "·";
      flake.style.position = "absolute";
      flake.style.left = Math.random() * 100 + "%";
      flake.style.top = "-20px";
      flake.style.color = "rgba(190,220,255,.55)";
      flake.style.fontSize = (8 + Math.random() * 12) + "px";
      flake.style.animation = `snowFall ${8 + Math.random() * 12}s linear infinite`;
      flake.style.animationDelay = Math.random() * 12 + "s";

      snow.appendChild(flake);
    }
  }

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
});
