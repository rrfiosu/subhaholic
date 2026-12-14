document.querySelectorAll(".reveal").forEach((element) => {
  element.classList.add("visible");
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const modal = document.querySelector(".love-modal");
const modalTitle = document.querySelector("#love-title");
const modalCopy = document.querySelector("#love-copy");
const closeModal = document.querySelector(".close-modal");

function showLove(title, copy) {
  if (!modal) return;
  modalTitle.textContent = title;
  modalCopy.textContent = copy;
  modal.hidden = false;
  document.body.classList.add("is-locked");
  closeModal.focus();
}

function hideLove() {
  if (!modal) return;
  modal.hidden = true;
  document.body.classList.remove("is-locked");
}

function releaseHearts(count = 20) {
  const holder = document.createElement("div");
  holder.className = "secret-hearts";
  document.body.appendChild(holder);

  for (let index = 0; index < count; index += 1) {
    const heart = document.createElement("span");
    heart.className = "secret-heart";
    heart.textContent = index % 3 === 0 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 24}px`;
    heart.style.animationDelay = `${Math.random() * 1.2}s`;
    holder.appendChild(heart);
  }

  window.setTimeout(() => holder.remove(), 6200);
}

if (modal) {
  closeModal.addEventListener("click", hideLove);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) hideLove();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideLove();
  });
}

document.querySelector(".heart-button")?.addEventListener("click", () => {
  showLove("I love you", "More than words, more than yesterday, and with every tomorrow.");
  releaseHearts();
});

document.querySelector(".note-heart")?.addEventListener("click", () => {
  showLove("A secret reminder", "You do not have to be perfect to be worthy of love. You are already enough, exactly as you are.");
  releaseHearts(16);
});

const photoSlider = document.querySelector(".photo-slider");

if (photoSlider) {
  const slides = Array.from(photoSlider.querySelectorAll(".photo-slide"));
  const dotsContainer = photoSlider.querySelector(".slide-dots");
  const previousButton = photoSlider.querySelector(".slide-prev");
  const nextButton = photoSlider.querySelector(".slide-next");
  let slideIndex = 0;
  let slideTimer;

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === 0);
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slide-dot${index === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Show photo ${index + 1}`);
    dot.addEventListener("click", (event) => {
      event.stopPropagation();
      showSlide(index);
    });
    dotsContainer.appendChild(dot);
  });

  function showSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideNumber) => {
      slide.classList.toggle("active", slideNumber === slideIndex);
    });
    dotsContainer.querySelectorAll(".slide-dot").forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === slideIndex);
    });
    createPinkSparks();
  }

  function createPinkSparks() {
    const burst = document.createElement("div");
    burst.className = "spark-burst";
    photoSlider.appendChild(burst);

    for (let index = 0; index < 12; index += 1) {
      const spark = document.createElement("span");
      spark.className = "pink-spark";
      const originX = 28 + Math.random() * 44;
      spark.style.left = `${originX}%`;
      spark.style.top = `${18 + Math.random() * 58}%`;
      spark.style.setProperty("--spark-x", `${-28 + Math.random() * 56}px`);
      spark.style.setProperty("--spark-y", `${-34 - Math.random() * 40}px`);
      burst.appendChild(spark);
    }

    window.setTimeout(() => burst.remove(), 900);
  }

  function moveSlide(direction) {
    showSlide(slideIndex + direction);
  }

  function restartTimer() {
    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => moveSlide(1), 2500);
  }

  previousButton.addEventListener("click", (event) => {
    event.stopPropagation();
    moveSlide(-1);
    restartTimer();
  });

  nextButton.addEventListener("click", (event) => {
    event.stopPropagation();
    moveSlide(1);
    restartTimer();
  });

  let touchStart = 0;
  photoSlider.addEventListener("touchstart", (event) => {
    touchStart = event.changedTouches[0].clientX;
  }, { passive: true });
  photoSlider.addEventListener("touchend", (event) => {
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 45) {
      moveSlide(distance > 0 ? -1 : 1);
      restartTimer();
    }
  }, { passive: true });

  restartTimer();
}

let portraitClicks = 0;
const portrait = document.querySelector("#secret-portrait");

function portraitSurprise() {
  portraitClicks += 1;
  if (portraitClicks === 5) {
    portraitClicks = 0;
    showLove("You found it", "This little heart has been keeping a secret: you are my favorite place to come back to.");
    releaseHearts(28);
  }
}

if (portrait) {
  portrait.addEventListener("click", portraitSurprise);
  portrait.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      portraitSurprise();
    }
  });
}

const reasons = [
  "The way you make an ordinary day feel beautiful.",
  "How you can make me smile even without trying.",
  "The kindness in your heart.",
  "Every little silly moment with you.",
  "The future I hope to build beside you."
];
let reasonIndex = 0;

document.querySelector(".surprise-memory")?.addEventListener("click", (event) => {
  const pill = document.createElement("span");
  pill.textContent = reasons[reasonIndex % reasons.length];
  document.querySelector(".reason-pills").appendChild(pill);
  reasonIndex += 1;
  if (reasonIndex >= reasons.length) {
    event.currentTarget.textContent = "Every reason leads back to you";
  }
  releaseHearts(8);
});

let secretCode = "";
document.addEventListener("keydown", (event) => {
  if (event.key.length !== 1) return;
  secretCode = (secretCode + event.key.toLowerCase()).slice(-4);
  if (secretCode === "love") {
    secretCode = "";
    showLove("Secret unlocked", "You typed the magic word. If love were a place, I would choose to stay with you.");
    releaseHearts(36);
  }
});

const nav = document.querySelector(".nav");

if (nav) {
  const musicButton = document.createElement("button");
  musicButton.type = "button";
  musicButton.className = "music-toggle";
  musicButton.setAttribute("aria-label", "Play theme song");
  musicButton.setAttribute("aria-pressed", "false");
  musicButton.innerHTML = '<span class="music-icon" aria-hidden="true">♪</span><span class="music-playing" aria-hidden="true">♡</span>';
  nav.appendChild(musicButton);

  const audio = new Audio("Glue-Song.mp3");
  audio.preload = "auto";
  audio.loop = true;
  audio.volume = 0;
  const savedTime = sessionStorage.getItem("subha-theme-time");
  let shouldResume = sessionStorage.getItem("subha-theme-playing") !== "false";
  let hasStarted = false;

  function fadeIn(duration = 1000) {
    const targetVolume = 0.04;
    const startedAt = performance.now();
    audio.volume = 0;

    function updateFade(now) {
      const progress = Math.min((now - startedAt) / duration, 1);
      audio.volume = targetVolume * progress;
      if (progress < 1) {
        window.requestAnimationFrame(updateFade);
      }
    }

    window.requestAnimationFrame(updateFade);
  }

  function restorePlayback() {
    if (hasStarted || !Number.isFinite(audio.duration)) return;
    const time = savedTime === null ? 9 : Number(savedTime);
    audio.currentTime = Math.min(Number.isFinite(time) ? Math.max(time, 0) : 9, audio.duration);
    hasStarted = true;
  }

  function startThemeSong() {
    audio.play()
      .then(() => {
        fadeIn();
        setMusicState(true);
      })
      .catch(() => setMusicState(false));
  }

  audio.addEventListener("loadedmetadata", () => {
    restorePlayback();
    if (shouldResume) startThemeSong();
  }, { once: true });

  if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
    restorePlayback();
    if (shouldResume) startThemeSong();
  }

  document.addEventListener("pointerdown", (event) => {
    if (shouldResume && audio.paused && !event.target.closest(".music-toggle")) {
      restorePlayback();
      startThemeSong();
    }
  }, { once: true });

  function setMusicState(playing) {
    musicButton.setAttribute("aria-pressed", String(playing));
    musicButton.setAttribute("aria-label", playing ? "Pause theme song" : "Play theme song");
  }

  musicButton.addEventListener("click", () => {
    if (!audio.paused) {
      shouldResume = false;
      sessionStorage.setItem("subha-theme-playing", "false");
      audio.pause();
      setMusicState(false);
    } else {
      shouldResume = true;
      audio.play()
        .then(() => {
          restorePlayback();
          sessionStorage.setItem("subha-theme-playing", "true");
          fadeIn();
          setMusicState(true);
        })
        .catch(() => setMusicState(false));
    }
  });

  function savePlaybackPosition() {
    if (!audio.paused && Number.isFinite(audio.currentTime)) {
      sessionStorage.setItem("subha-theme-time", String(audio.currentTime));
      sessionStorage.setItem("subha-theme-playing", "true");
    }
  }

  window.setInterval(savePlaybackPosition, 500);
  window.addEventListener("pagehide", savePlaybackPosition);
  window.addEventListener("beforeunload", savePlaybackPosition);
  audio.addEventListener("ended", () => setMusicState(false));
  audio.addEventListener("pause", () => setMusicState(false));
  audio.addEventListener("play", () => setMusicState(true));
}
