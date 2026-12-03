(() => {
  "use strict";

  const imageRows = [
    ["login-attempt-monitor-cover.jpg", "finance-automation-cli-cover.jpg"],
    ["finance-automation-cli-cover.jpg", "login-attempt-monitor-cover.jpg"]
  ];

  function fillMarquee(trackId, sources) {
    const track = document.getElementById(trackId);
    if (!track) return;
    const repeated = sources.concat(sources, sources);
    track.innerHTML = repeated.map((src) =>
      '<img src="' + src + '" alt="" loading="lazy" decoding="async">'
    ).join("");
  }

  fillMarquee("marqueeTrackOne", imageRows[0]);
  fillMarquee("marqueeTrackTwo", imageRows[1]);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.classList.add("js-enabled");

  const fadeItems = Array.from(document.querySelectorAll(".fade-in"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    fadeItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const fadeObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "50px", threshold: 0 });
    fadeItems.forEach((item) => fadeObserver.observe(item));
  }

  const aboutText = document.getElementById("animatedText");
  let textCharacters = [];
  if (aboutText) {
    const fullText = aboutText.textContent.trim();
    const animatedLine = document.createElement("span");
    animatedLine.className = "animated-text";
    animatedLine.setAttribute("aria-hidden", "true");
    aboutText.setAttribute("aria-label", fullText);
    aboutText.replaceChildren(animatedLine);

    textCharacters = Array.from(fullText).map((character) => {
      const span = document.createElement("span");
      span.textContent = character;
      animatedLine.appendChild(span);
      return span;
    });
  }

  const marquee = document.querySelector(".marquee-section");
  const trackOne = document.getElementById("marqueeTrackOne");
  const trackTwo = document.getElementById("marqueeTrackTwo");
  let frameQueued = false;

  function updateScrollEffects() {
    frameQueued = false;

    if (marquee && trackOne && trackTwo && !reducedMotion) {
      const sectionTop = marquee.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      const travel = offset - 200;
      trackOne.style.transform = "translate3d(" + travel + "px, 0, 0)";
      trackTwo.style.transform = "translate3d(" + (-travel) + "px, 0, 0)";
    }

    if (aboutText && textCharacters.length && !reducedMotion) {
      const rect = aboutText.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1,
        (window.innerHeight * 0.8 - rect.top) / (rect.height + window.innerHeight * 0.6)
      ));
      const total = textCharacters.length;

      textCharacters.forEach((span, index) => {
        const start = index / total - 0.1;
        const end = index / total + 0.05;
        const characterProgress = Math.max(0, Math.min(1,
          (progress - start) / (end - start)
        ));
        span.style.opacity = String(0.2 + characterProgress * 0.8);
      });
    }
  }

  function requestScrollUpdate() {
    if (frameQueued) return;
    frameQueued = true;
    window.requestAnimationFrame(updateScrollEffects);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollEffects();

  const magneticPortrait = document.querySelector(".hero-art");
  if (magneticPortrait && !reducedMotion) {
    const padding = 150;
    const strength = 3;
    let currentX = 0;
    let currentY = 0;

    function resetPortrait() {
      currentX = 0;
      currentY = 0;
      magneticPortrait.classList.remove("is-active");
      magneticPortrait.style.transform = "translate3d(0, 0, 0)";
    }

    window.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") {
        resetPortrait();
        return;
      }

      const rect = magneticPortrait.getBoundingClientRect();
      const baseLeft = rect.left - currentX;
      const baseTop = rect.top - currentY;
      const insideMagnetRange =
        event.clientX >= baseLeft - padding &&
        event.clientX <= baseLeft + rect.width + padding &&
        event.clientY >= baseTop - padding &&
        event.clientY <= baseTop + rect.height + padding;

      if (!insideMagnetRange) {
        resetPortrait();
        return;
      }

      const deltaX = (event.clientX - (baseLeft + rect.width / 2)) / strength;
      const deltaY = (event.clientY - (baseTop + rect.height / 2)) / strength;
      currentX = deltaX;
      currentY = deltaY;
      magneticPortrait.classList.add("is-active");
      magneticPortrait.style.transform = "translate3d(" + deltaX + "px, " + deltaY + "px, 0)";
    }, { passive: true });

    window.addEventListener("pointerleave", resetPortrait);
  }

  const currentYear = document.getElementById("year");
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());
})();
