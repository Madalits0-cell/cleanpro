
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const opened = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "×" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }


  // PROMOTIONAL SLIDESHOW
  const slider = document.getElementById("advert-slider");

  if (slider) {
    const slides = [...slider.querySelectorAll(".advert-slide")];
    const dots = [...slider.querySelectorAll(".slider-dot")];
    const previous = slider.querySelector(".slider-prev");
    const next = slider.querySelector(".slider-next");
    const progress = document.getElementById("slider-progress");

    const duration = 5000;
    let active = 0;
    let timer = null;
    let paused = false;

    function showSlide(index) {
      active = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === active);
        slide.setAttribute("aria-hidden", String(i !== active));
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === active);

        if (i === active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      if (progress) {
        progress.style.transition = "none";
        progress.style.width = "0%";

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!paused && !document.hidden &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              progress.style.transition = `width ${duration}ms linear`;
              progress.style.width = "100%";
            }
          });
        });
      }
    }

    function stopSlideshow() {
      clearInterval(timer);
      timer = null;
    }

    function startSlideshow() {
      stopSlideshow();

      if (
        paused ||
        document.hidden ||
        slides.length < 2 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      timer = setInterval(() => {
        showSlide(active + 1);
      }, duration);
    }

    function changeSlide(index) {
      showSlide(index);
      startSlideshow();
    }

    if (slides.length) {
      showSlide(0);
      startSlideshow();
    }

    if (next) {
      next.addEventListener("click", () => changeSlide(active + 1));
    }

    if (previous) {
      previous.addEventListener("click", () => changeSlide(active - 1));
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => changeSlide(index));
    });

    slider.addEventListener("mouseenter", () => {
      paused = true;
      stopSlideshow();
    });

    slider.addEventListener("mouseleave", () => {
      paused = false;
      startSlideshow();
    });

    slider.addEventListener("focusin", () => {
      paused = true;
      stopSlideshow();
    });

    slider.addEventListener("focusout", event => {
      if (!slider.contains(event.relatedTarget)) {
        paused = false;
        startSlideshow();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stopSlideshow();
      } else {
        startSlideshow();
      }
    });
  }


  // CURRENT YEAR
  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
