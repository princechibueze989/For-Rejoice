// Personalise this section before sharing the birthday website.
const BIRTHDAY_CONFIG = {
  name: "My Paddy",
  finalMessage: "My Realest Friend,Omo where do I start from\nHappy birthdayyyy🎉❤️Thank you for existing,Thank you for being a good friend to me. You met me at a very Chinese stage in my life where I was still trying to figure out myself and what I wanted to be,Mehn I’d be lying if I told you i didn’t value your friendship\n\nYou taught me a lot of things and you didn’t even know it,We’ve come far as friends,Rejoice and Prince the dynamic duo😂. I wish you all the best life has to offer for you🫶I pray you succeed in all endeavors of life and that you will surpass people’s expectations of you,I might not have said this but you helped me in many ways..Academically,socially and so on,Things I told you about that I wanted to give up on and you encouraged me to see them through. I really hope you get all the things you ever wished and prayed for cause you deserve every one of it\n\nMy paddy from day one..God bless you immensely and have a blast🫶❤️",
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const safeName = BIRTHDAY_CONFIG.name.trim() || "You";
const text = (selector, value) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value;
  });
};

text("[data-name]", safeName);
text("[data-final-wish]", BIRTHDAY_CONFIG.finalMessage);

const nameLetters = document.querySelector("[data-name-letters]");
const accessibleName = document.createElement("span");
accessibleName.className = "visually-hidden";
accessibleName.textContent = safeName;
nameLetters.setAttribute("aria-label", safeName);
nameLetters.append(accessibleName);
nameLetters.setAttribute("aria-hidden", "false");
safeName.split("").forEach((character, index) => {
  const letter = document.createElement("span");
  if (character === " ") {
    letter.className = "letter-space";
    letter.setAttribute("aria-hidden", "true");
  } else {
    letter.className = "letter";
    letter.style.animationDelay = `${1.05 + index * 0.075}s`;
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = character;
  }
  nameLetters.append(letter);
});
const titleHeart = document.createElement("span");
titleHeart.className = "title-heart";
titleHeart.setAttribute("aria-hidden", "true");
titleHeart.textContent = "❤️";
nameLetters.append(titleHeart);

function createParticles(container, amount) {
  if (!container || reducedMotion) return;
  for (let index = 0; index < amount; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.setProperty("--duration", `${6 + Math.random() * 8}s`);
    particle.style.setProperty("--delay", `${-Math.random() * 10}s`);
    container.append(particle);
  }
}

createParticles(document.querySelector('[data-particles="opening"]'), 34);

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const filmDialog = document.querySelector("[data-film-dialog]");
const surpriseVideo = document.querySelector("[data-surprise-video]");
const videoError = document.querySelector("[data-video-error]");
const closeFilmButton = document.querySelector("[data-close-film]");
let lastFocusedElement = null;
let isClosingFilm = false;

function closeFilm() {
  if (!filmDialog.open || isClosingFilm) return;
  isClosingFilm = true;
  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;
  filmDialog.close();
}

document.querySelectorAll("[data-open-film]").forEach((button) => {
  button.addEventListener("click", async () => {
    lastFocusedElement = button;
    isClosingFilm = false;
    videoError.hidden = true;
    videoError.textContent = "";
    document.body.classList.add("dialog-open");
    filmDialog.showModal();
    closeFilmButton.focus();
    try {
      await surpriseVideo.play();
    } catch (error) {
      if (error.name === "NotAllowedError") {
        videoError.textContent = "Press play on the video controls to begin your film.";
      } else if (error.name === "AbortError" && isClosingFilm) {
        return;
      } else {
        videoError.textContent = "Your film could not be loaded. Check that the MP4 is saved at the configured video path.";
        console.error("Surprise video failed to play.", error);
      }
      videoError.hidden = false;
    }
  });
});

closeFilmButton.addEventListener("click", closeFilm);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && filmDialog.open) {
    event.preventDefault();
    closeFilm();
  }
});
filmDialog.addEventListener("click", (event) => {
  if (event.target === filmDialog) closeFilm();
});
filmDialog.addEventListener("close", () => {
  surpriseVideo.pause();
  surpriseVideo.currentTime = 0;
  document.body.classList.remove("dialog-open");
  isClosingFilm = false;
  if (lastFocusedElement && document.contains(lastFocusedElement)) lastFocusedElement.focus();
});
surpriseVideo.addEventListener("error", () => {
  if (!filmDialog.open) return;
  videoError.textContent = "Your film could not be loaded. Check that the MP4 is saved at the configured video path.";
  videoError.hidden = false;
});

const finalButton = document.querySelector("[data-reveal-final]");
const finalMessage = document.querySelector("[data-final-message]");
let finalParticlesCreated = false;
finalButton.addEventListener("click", () => {
  const isExpanded = finalButton.getAttribute("aria-expanded") === "true";
  const shouldExpand = !isExpanded;
  finalMessage.hidden = !shouldExpand;
  finalButton.setAttribute("aria-expanded", String(shouldExpand));
  finalButton.querySelector("span").textContent = shouldExpand
    ? "Close your message"
    : "Open your message";
  if (shouldExpand && !finalParticlesCreated) {
    createParticles(document.querySelector('[data-particles="final"]'), 24);
    finalParticlesCreated = true;
  }
});
