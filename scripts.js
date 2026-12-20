const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typeof Lenis !== "undefined" && !reduceMotion) {
  const lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    syncTouch: false,
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };

  requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const hash = link.getAttribute("href");

      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, {
        offset: 0,
        duration: 1.1,
      });
      history.replaceState(null, "", hash);

      const mobileNav = document.querySelector("#mainNav.show");
      if (mobileNav && window.bootstrap?.Collapse) {
        bootstrap.Collapse.getOrCreateInstance(mobileNav).hide();
      }
    });
  });
}

const testimonialWrapper = document.querySelector(
  ".testimonial-carousel .swiper-wrapper",
);
const testimonialSlides = Array.from(
  testimonialWrapper.querySelectorAll(".swiper-slide"),
);

testimonialSlides.forEach((slide) => {
  const duplicate = slide.cloneNode(true);
  duplicate.setAttribute("aria-hidden", "true");
  duplicate.querySelector(".review-card").setAttribute("aria-hidden", "true");
  testimonialWrapper.appendChild(duplicate);
});

new Swiper(".testimonial-carousel", {
  slidesPerView: 2,
  slidesPerGroup: 1,
  spaceBetween: 16,
  loop: true,
  loopAdditionalSlides: 4,
  watchOverflow: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  speed: 700,
  navigation: {
    nextEl: ".testimonial-next",
    prevEl: ".testimonial-prev",
  },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 45 },

    992: { slidesPerView: 2, spaceBetween: 45 },
    1200: { slidesPerView: 4, spaceBetween: 45 },
  },
});
