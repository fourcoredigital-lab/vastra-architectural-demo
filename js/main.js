(function () {
  function initClock() {
    const el = document.querySelector("[data-ist-clock]");
    if (!el) return;

    const update = () => {
      const now = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
      el.textContent = `IST ${now}`;
    };

    update();
    setInterval(update, 1000);
  }

  function initNav() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const links = document.querySelector("[data-nav-links]");
    if (toggle && links) {
      toggle.addEventListener("click", () => {
        const open = links.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
    }

    const current = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach((a) => {
      if (a.getAttribute("href") === current) {
        a.classList.add("active");
      }
    });
  }

  function initModal() {
    const backdrop = document.querySelector("[data-viewing-modal]");
    if (!backdrop) return;

    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-viewing]");
      if (openBtn) {
        e.preventDefault();
        const projectInput = backdrop.querySelector('input[name="project"]');
        if (projectInput && openBtn.dataset.project) {
          projectInput.value = openBtn.dataset.project;
        }
        backdrop.classList.add("is-open");
        return;
      }

      if (e.target.matches("[data-close-viewing]") || e.target === backdrop) {
        backdrop.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") backdrop.classList.remove("is-open");
    });
  }

  window.showToast = function showToast(message) {
    let toast = document.querySelector("[data-toast]");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("data-toast", "");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(window.__vastraToastTimer);
    window.__vastraToastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3200);
  };

  initClock();
  initNav();
  initModal();
})();