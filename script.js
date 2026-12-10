const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const backToTop = document.querySelector(".back-to-top");
const bioModal = document.querySelector("#bio-modal");
const contactModal = document.querySelector("#contact-modal");

function closeMobileNav() {
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
  navLinks.classList.remove("open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

document.querySelectorAll("[data-open-bio]").forEach((button) => {
  button.addEventListener("click", () => bioModal.showModal());
});

document.querySelector("[data-open-contact]").addEventListener("click", () => {
  contactModal.showModal();
});

document.querySelectorAll("[data-print]").forEach((button) => {
  button.addEventListener("click", () => window.print());
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

document.querySelector("[data-close-dialog]").addEventListener("click", () => bioModal.close());

document.querySelector("#inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = formData.get("name").toString().trim();
  const message = formData.get("message").toString().trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Hi Manoj,\n\n${message}\n\nBest,\n${name}`);
  window.location.href = `mailto:manoj71523@gmail.com?subject=${subject}&body=${body}`;
  contactModal.close();
});

const filterButtons = document.querySelectorAll(".filter-button");
const skillCards = document.querySelectorAll(".skill-card");
const filterEmpty = document.querySelector(".filter-empty");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let visibleCount = 0;
    skillCards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !visible);
      if (visible) visibleCount += 1;
    });
    filterEmpty.hidden = visibleCount > 0;
  });
});

document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("click", () => {
    const wasOpen = card.classList.contains("detail-open");
    document.querySelectorAll(".skill-card.detail-open").forEach((openCard) => {
      openCard.classList.remove("detail-open");
    });
    if (!wasOpen) card.classList.add("detail-open");
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.click();
    }
  });
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const status = document.querySelector(".copy-status");
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "COPIED!";
      status.textContent = `${value} copied to clipboard.`;
      window.setTimeout(() => {
        button.textContent = "COPY";
        status.textContent = "";
      }, 2200);
    } catch (error) {
      status.textContent = "Copy unavailable. Please select and copy the contact detail.";
      console.error("Could not copy contact detail:", error);
    }
  });
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll("[data-close-dialog]").forEach((link) => {
  link.addEventListener("click", () => {
    if (link.hash) {
      document.querySelector(link.hash).scrollIntoView({ behavior: "smooth" });
    }
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

window.addEventListener("beforeprint", () => {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
});
