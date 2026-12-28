
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // 1. MOBILE NAVIGATION
  // ==========================================
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove("is-open");
      menuButton.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    };

    const openMenu = () => {
      navigation.classList.add("is-open");
      menuButton.classList.add("is-open");
      menuButton.setAttribute("aria-expanded", "true");
      menuButton.setAttribute("aria-label", "Close navigation");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        navigation.classList.contains("is-open") &&
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // ==========================================
  // 2. HOMEPAGE SLIDESHOW
  // ==========================================
  const slider = document.getElementById("hero-slider");

  if (slider) {
    const slides = [...slider.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".slider-dot")];
    const previous = document.getElementById("slide-prev");
    const next = document.getElementById("slide-next");
    const counter = document.getElementById("slide-counter");

    let currentSlide = 0;
    let autoplay;

    const duration = 10000;

    const showSlide = index => {
      if (!slides.length) return;

      currentSlide = (index + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === currentSlide);
        slide.setAttribute(
          "aria-hidden",
          i === currentSlide ? "false" : "true"
        );
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === currentSlide);
        dot.setAttribute(
          "aria-pressed",
          i === currentSlide ? "true" : "false"
        );
      });

      if (counter) {
        counter.textContent =
          `${String(currentSlide + 1).padStart(2, "0")} / ` +
          `${String(slides.length).padStart(2, "0")}`;
      }
    };

    const stopAutoplay = () => {
      if (autoplay) clearInterval(autoplay);
    };

    const startAutoplay = () => {
      stopAutoplay();

      if (
        slides.length > 1 &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        autoplay = setInterval(() => {
          showSlide(currentSlide + 1);
        }, duration);
      }
    };

    if (previous) {
      previous.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startAutoplay();
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startAutoplay();
      });
    }

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        startAutoplay();
      });
    });

    slider.addEventListener("mouseenter", stopAutoplay);
    slider.addEventListener("mouseleave", startAutoplay);
    slider.addEventListener("focusin", stopAutoplay);
    slider.addEventListener("focusout", startAutoplay);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    });

    showSlide(0);
    startAutoplay();
  }

  // ==========================================
  // 3. FOOTER YEAR
  // ==========================================
  document.querySelectorAll("[data-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  // ==========================================
  // 4. BOOKING FORM
  // ==========================================
  const bookingForm = document.getElementById("booking-form");

  if (bookingForm) {
    const steps = [...bookingForm.querySelectorAll(".booking-step")];
    const nextButton = document.getElementById("next-step");
    const backButton = document.getElementById("back-step");
    const errorBox = document.getElementById("form-error");
    const successBox = document.getElementById("booking-success");

    const progress = document.querySelector(".booking-progress span");
    const stepCount = document.getElementById("step-count");

    const serviceRadios = [
      ...bookingForm.querySelectorAll('input[name="service"]')
    ];

    const otherService = document.getElementById("other-service");

    let currentStep = 0;

    const serviceNames = {
      residential: "Residential Cleaning",
      deep: "Deep Cleaning",
      office: "Office Cleaning",
      commercial: "Commercial Cleaning",
      move: "Move-In / Move-Out Cleaning",
      carpet: "Carpet Cleaning",
      window: "Window Cleaning",
      upholstery: "Upholstery Cleaning",
      construction: "Post-Construction Cleaning"
    };

    // Preselect service when arriving from a service link.
    const params = new URLSearchParams(window.location.search);
    const requestedService = params.get("service");

    if (requestedService && serviceNames[requestedService]) {
      const requestedName = serviceNames[requestedService];

      const matchingRadio = serviceRadios.find(
        radio => radio.value === requestedName
      );

      if (matchingRadio) {
        matchingRadio.checked = true;
      }
    }

    // Prevent selecting a date in the past.
    const dateInput = document.getElementById("preferred-date");

    if (dateInput) {
      const today = new Date();
      const localToday = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
      ].join("-");

      dateInput.min = localToday;
    }

    const getValue = id => {
      const element = document.getElementById(id);
      if (!element) return "";

      if (element.type === "checkbox") {
        return element.checked ? "Yes" : "No";
      }

      return element.value.trim();
    };

    const selectedService = () => {
      if (otherService && otherService.value.trim()) {
        return otherService.value.trim();
      }

      const selected = serviceRadios.find(radio => radio.checked);
      return selected ? selected.value : "";
    };

    // Update the booking summary.
    const updateSummary = () => {
      const service = document.getElementById("summary-service");
      const property = document.getElementById("summary-property");
      const location = document.getElementById("summary-location");
      const date = document.getElementById("summary-date");

      if (service) {
        service.textContent = selectedService() || "Not selected";
      }

      if (property) {
        const type = getValue("propertyType");
        const size = getValue("propertySize");

        property.textContent =
          [type, size].filter(Boolean).join(" · ") || "Not provided";
      }

      if (location) {
        location.textContent = getValue("location") || "Not provided";
      }

      if (date) {
        const preferredDate = getValue("preferred-date");
        const preferredTime = getValue("preferredTime");

        date.textContent =
          [preferredDate, preferredTime]
            .filter(Boolean)
            .join(" · ") || "Not selected";
      }
    };

    const updateStep = () => {
      steps.forEach((step, index) => {
        const active = index === currentStep;
        step.classList.toggle("is-active", active);
        step.hidden = !active;
      });

      if (backButton) {
        backButton.disabled = currentStep === 0;
      }

      if (nextButton) {
        nextButton.textContent =
          currentStep === steps.length - 1
            ? "Prepare request"
            : "Continue";
      }

      if (progress) {
        progress.style.width =
          `${((currentStep + 1) / steps.length) * 100}%`;
      }

      if (stepCount) {
        stepCount.textContent =
          `STEP ${currentStep + 1} OF ${steps.length}`;
      }

      if (errorBox) {
        errorBox.textContent = "";
        errorBox.hidden = true;
      }

      updateSummary();
    };

    const showError = message => {
      if (errorBox) {
        errorBox.textContent = message;
        errorBox.hidden = false;
      }
    };

    // Validate only the currently visible step.
    const validateCurrentStep = () => {
      const activeStep = steps[currentStep];
      if (!activeStep) return true;

      if (currentStep === 0) {
        const hasService = serviceRadios.some(radio => radio.checked);
        const hasOther = otherService && otherService.value.trim();

        if (!hasService && !hasOther) {
          showError("Please select a cleaning service or enter another service.");
          return false;
        }
      }

      const fields = [
        ...activeStep.querySelectorAll(
          "input:not([type='radio']):not([type='checkbox']), select, textarea"
        )
      ];

      for (const field of fields) {
        if (!field.checkValidity()) {
          field.reportValidity();
          return false;
        }
      }

      const requiredRadios = [
        ...activeStep.querySelectorAll('input[type="radio"][required]')
      ];

      const radioNames = [...new Set(
        requiredRadios.map(radio => radio.name)
      )];

      for (const name of radioNames) {
        const checked = activeStep.querySelector(
          `input[type="radio"][name="${name}"]:checked`
        );

        if (!checked) {
          showError("Please select one of the available options.");
          return false;
        }
      }

      const checkboxes = [
        ...activeStep.querySelectorAll(
          'input[type="checkbox"][required]'
        )
      ];

      for (const checkbox of checkboxes) {
        if (!checkbox.checked) {
          checkbox.reportValidity();
          return false;
        }
      }

      return true;
    };

    const advanceStep = () => {
      if (!validateCurrentStep()) return;

      if (currentStep < steps.length - 1) {
        currentStep++;
        updateStep();
        bookingForm.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      } else {
        prepareDemoRequest();
      }
    };

    const prepareDemoRequest = () => {
      updateSummary();

      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }

      bookingForm.hidden = true;
    };

    if (nextButton) {
      nextButton.addEventListener("click", event => {
        event.preventDefault();
        advanceStep();
      });
    }

    if (backButton) {
      backButton.addEventListener("click", event => {
        event.preventDefault();

        if (currentStep > 0) {
          currentStep--;
          updateStep();
        }
      });
    }

    // Prevent accidental page reload if Enter is pressed.
    bookingForm.addEventListener("submit", event => {
      event.preventDefault();
      advanceStep();
    });

    bookingForm.addEventListener("input", updateSummary);
    bookingForm.addEventListener("change", updateSummary);

    updateStep();
  }

  // ==========================================
  // 5. CONTACT FORM
  // ==========================================
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    const feedback = document.getElementById("contact-feedback");

    contactForm.addEventListener("submit", event => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      if (feedback) {
        feedback.textContent =
          "Your enquiry has been prepared in this demo, but it has NOT been sent. An enquiry service must be connected before messages can be received.";

        feedback.classList.add("is-visible");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
      }
    });
  }
});
