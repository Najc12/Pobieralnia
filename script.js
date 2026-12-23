
document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // MOTYW STRONY
  // =========================

  const themeBtn = document.getElementById("theme-toggle");

  if (themeBtn) {

    if (localStorage.getItem("theme") === "light") {
      document.body.classList.add("light-theme");
      themeBtn.textContent = "☀️";
    }

    themeBtn.addEventListener("click", () => {

      document.body.classList.toggle("light-theme");

      const light = document.body.classList.contains("light-theme");

      themeBtn.textContent = light ? "☀️" : "☾";
      localStorage.setItem("theme", light ? "light" : "dark");

    });
  }


  // =========================
  // ŚNIEG
  // =========================

  const snowCanvas = document.createElement("canvas");

  snowCanvas.id = "christmas-snow";

  document.body.appendChild(snowCanvas);

  const ctx = snowCanvas.getContext("2d");

  let snowflakes = [];

  function resizeSnow() {

    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;

    const amount = Math.min(
      180,
      Math.floor(window.innerWidth / 8)
    );

    snowflakes = [];

    for (let i = 0; i < amount; i++) {

      snowflakes.push({
        x: Math.random() * snowCanvas.width,
        y: Math.random() * snowCanvas.height,
        radius: Math.random() * 3 + 1,
        speed: Math.random() * 1.5 + 0.5,
        wind: Math.random() * 0.8 - 0.4,
        opacity: Math.random() * 0.7 + 0.3
      });

    }
  }

  function drawSnow() {

    ctx.clearRect(
      0,
      0,
      snowCanvas.width,
      snowCanvas.height
    );

    snowflakes.forEach(snow => {

      ctx.beginPath();

      ctx.arc(
        snow.x,
        snow.y,
        snow.radius,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(255,255,255,${snow.opacity})`;

      ctx.shadowBlur = 8;
      ctx.shadowColor = "#ffffff";

      ctx.fill();

      snow.y += snow.speed;
      snow.x += snow.wind;

      if (snow.y > snowCanvas.height) {
        snow.y = -10;
        snow.x = Math.random() * snowCanvas.width;
      }

      if (snow.x > snowCanvas.width) snow.x = 0;
      if (snow.x < 0) snow.x = snowCanvas.width;

    });

    ctx.shadowBlur = 0;

    requestAnimationFrame(drawSnow);
  }

  resizeSnow();
  drawSnow();

  window.addEventListener("resize", resizeSnow);


  // =========================
  // ŚWIĄTECZNA GIRLANDA
  // =========================

  const garland = document.createElement("div");

  garland.className = "christmas-garland";

  garland.innerHTML = `
    <div class="garland-wire"></div>

    <span class="christmas-light red"></span>
    <span class="christmas-light green"></span>
    <span class="christmas-light blue"></span>
    <span class="christmas-light yellow"></span>
    <span class="christmas-light red"></span>
    <span class="christmas-light green"></span>
    <span class="christmas-light blue"></span>
    <span class="christmas-light yellow"></span>
    <span class="christmas-light red"></span>
    <span class="christmas-light green"></span>
    <span class="christmas-light blue"></span>
    <span class="christmas-light yellow"></span>
    <span class="christmas-light red"></span>
    <span class="christmas-light green"></span>
    <span class="christmas-light blue"></span>
    <span class="christmas-light yellow"></span>
  `;

  document.body.appendChild(garland);


  // =========================
  // ŚWIĄTECZNE DEKORACJE
  // =========================

  const decorations = document.createElement("div");

  decorations.className = "christmas-decorations";

  decorations.innerHTML = `
    <div class="christmas-corner left">🎄</div>
    <div class="christmas-corner right">🎄</div>

    <div class="christmas-badge">
      🎅 Wesołych Świąt! 🎁
    </div>
  `;

  document.body.appendChild(decorations);


  // =========================
  // LIGHTBOX
  // =========================

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.querySelector(".lightbox .close");

  if (lightbox && lightboxImg && closeBtn) {

    document.querySelectorAll(".gallery img").forEach(img => {

      img.addEventListener("click", () => {

        lightbox.style.display = "flex";
        lightboxImg.src = img.src;

      });

    });

    closeBtn.addEventListener("click", () => {
      lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", e => {

      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }

    });
  }


  // =========================
  // AKTUALNOŚCI
  // =========================

  document.querySelectorAll(".news-button").forEach(button => {

    button.addEventListener("click", () => {

      const card = button.parentElement;

      card.classList.toggle("active");

      button.textContent = card.classList.contains("active")
        ? "Ukryj"
        : "Czytaj więcej";

    });

  });


  // =========================
  // REKRUTACJA
  // =========================

  document.querySelectorAll(".recruit-toggle").forEach(button => {

    button.addEventListener("click", () => {

      const card = button.parentElement;

      card.classList.toggle("active");

      button.textContent = card.classList.contains("active")
        ? "Ukryj"
        : "Czytaj więcej";

    });

  });


  // =========================
  // ENTER W OGLĄDANKO
  // =========================

  const passwordInput = document.getElementById("watch-password");
  const loginButton = document.getElementById("watch-login-button");

  if (passwordInput && loginButton) {

    passwordInput.addEventListener("keydown", e => {

      if (e.key === "Enter") {
        loginButton.click();
      }

    });

  }


  // =========================
  // PARALAKSA TŁA
  // =========================

  const bg = document.getElementById("background-layer");

  if (bg) {

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", e => {

      mouseX = (e.clientX / window.innerWidth - 0.5) * 40;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 40;

    });

    function animateBackground() {

      currentX += (mouseX - currentX) * 0.05;
      currentY += (mouseY - currentY) * 0.05;

      bg.style.transform =
        `translate(${currentX}px, ${currentY}px) scale(1.08)`;

      requestAnimationFrame(animateBackground);

    }

    animateBackground();

  }

});
