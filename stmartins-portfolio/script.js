(() => {
  "use strict";

  // Keep personal details and project links together here for straightforward updates.
  const siteConfig = {
    githubUsername: "stmartinsagbibenson-hub",
    email: "stmartinsagbibenson@gmail.com",
    whatsappNumber: "09163130149",
    // Add a JSON form endpoint here to enable direct website submissions.
    formEndpoint: "",
    // Add { name, url, description, language } entries here to pin repositories.
    featuredRepositories: []
  };

  const projects = [
    {
      name: "Transaction Risk Flagging API",
      description: "A Python API for reviewing financial transactions against configurable risk rules. It validates incoming transaction data, evaluates the applicable checks, and returns a structured result that can flag activity for further review. The project explores clear API design, predictable rule-based decisions, input validation with Pydantic, and tests with Pytest so the rules can be checked and refined."
    },
    {
      name: "Login Attempt Monitor",
      description: "A command-line security tool for inspecting login activity and identifying repeated failed attempts. It applies configurable thresholds and lockout behaviour to help make suspicious patterns easier to spot and review. The project focuses on practical defensive monitoring, readable command-line feedback, and testing the response logic with Python’s standard tools."
    },
    {
      name: "Alarm CLI Application",
      description: "A Python command-line alarm scheduler for creating, viewing, and removing scheduled reminders. It monitors scheduled times asynchronously so the application can keep checking for alarms without blocking other work. Schedules are stored as JSON, keeping the data straightforward to review and manage between runs."
    },
    {
      name: "Cognify",
      description: "A student-focused study app that brings tutorials, study material, and practice questions into one learning experience. Students can review a topic, work through guided explanations, and answer questions to practise what they have learned. The focus is on helping students organise study and build understanding through practice; AI can support parts of the experience without defining the whole product."
    },
    {
      name: "Finance Automation CLI",
      description: "A Python command-line project for organising transaction records and reviewing personal spending. It imports transaction data, stores it with SQLite, categorises entries, and supports budget reviews and readable summaries. The project explores how small automation tools can make routine finance tracking easier to manage and understand."
    }
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);

  function renderProjects() {
    const grid = document.getElementById("project-grid");
    if (!grid) return;
    grid.innerHTML = projects.map((project) =>
      '<article class="project-entry"><h3>' + escapeHtml(project.name) + '</h3><p>' + escapeHtml(project.description) + '</p></article>'
    ).join("");
  }

  function renderRepositories(repositories) {
    const list = document.getElementById("repo-list");
    if (!list) return;
    if (!repositories.length) {
      list.innerHTML = '<p class="repo-state">No public repositories are available to show yet. Visit the profile for the latest activity.</p>';
      return;
    }
    list.innerHTML = repositories.slice(0, 4).map((repo) =>
      '<article class="repo-item"><a href="' + escapeHtml(repo.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(repo.name) + ' ↗</a>' +
      '<span class="repo-language">' + escapeHtml(repo.language || "Repository") + '</span>' +
      '<p>' + escapeHtml(repo.description || "Public repository") + '</p></article>'
    ).join("");
  }

  async function loadRepositories() {
    if (siteConfig.featuredRepositories.length) {
      renderRepositories(siteConfig.featuredRepositories);
      return;
    }
    const list = document.getElementById("repo-list");
    if (!list) return;
    try {
      const response = await fetch("https://api.github.com/users/" + encodeURIComponent(siteConfig.githubUsername) + "/repos?sort=updated&per_page=8", {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) throw new Error("GitHub returned " + response.status);
      const data = await response.json();
      const repositories = data.filter((repo) => !repo.fork && !repo.archived).slice(0, 4).map((repo) => ({
        name:repo.name, url:repo.html_url, description:repo.description, language:repo.language
      }));
      renderRepositories(repositories);
    } catch {
      list.innerHTML = '<p class="repo-state">Could not load repository details right now. The GitHub profile remains available above.</p>';
    }
  }

  function configureWhatsApp() {
    const link = document.getElementById("whatsapp-link");
    const label = document.getElementById("whatsapp-label");
    const rawNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
    if (!link || !label || !rawNumber) return;
    const internationalNumber = rawNumber.startsWith("0") ? "234" + rawNumber.slice(1) : rawNumber;
    link.href = "https://wa.me/" + internationalNumber;
    label.textContent = "+234 " + rawNumber.replace(/^0/, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1 $2 $3");
    link.hidden = false;
  }

  function setupNavigation() {
    const button = document.querySelector(".menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!button || !nav) return;
    const closeMenu = () => {
      button.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
    window.addEventListener("resize", () => { if (window.innerWidth > 760) closeMenu(); });
  }

  function setupHeaderGlass() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const updateGlass = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    updateGlass();
    window.addEventListener("scroll", updateGlass, { passive: true });
  }

  function setupScrollReveal() {
    const targets = document.querySelectorAll(
      ".section-kicker, .section-heading-row, .about-layout, .focus-strip > div, .skill-card, .project-entry, .github-layout, .timeline-item, .contact-layout, .footer-top"
    );
    if (!targets.length) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    targets.forEach((target, index) => {
      target.classList.add("scroll-reveal");
      target.style.setProperty("--reveal-delay", (index % 4) * 75 + "ms");
    });
    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -48px 0px", threshold: 0.08 });
    targets.forEach((target) => revealObserver.observe(target));
  }

  function setupPointerSheen() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".site-header, .glass-panel, .project-entry").forEach((surface) => {
      surface.addEventListener("pointermove", (event) => {
        if (event.pointerType !== "mouse") return;
        const bounds = surface.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        surface.style.setProperty("--pointer-x", x + "%");
        surface.style.setProperty("--pointer-y", y + "%");
      }, { passive: true });
      surface.addEventListener("pointerleave", () => {
        surface.style.removeProperty("--pointer-x");
        surface.style.removeProperty("--pointer-y");
      });
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");
    if (!form || !status) return;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const fields = Object.fromEntries(new FormData(form).entries());
      const payload = {
        name:String(fields.name || "").trim(), email:String(fields.email || "").trim(),
        subject:String(fields.subject || "").trim(), message:String(fields.message || "").trim()
      };
      status.textContent = "";
      status.removeAttribute("data-state");
      if (!siteConfig.formEndpoint) {
        const body = "Name: " + payload.name + "\nEmail: " + payload.email + "\n\n" + payload.message;
        const mailto = "mailto:" + siteConfig.email + "?subject=" + encodeURIComponent(payload.subject) + "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app should open with the message ready. Send it there to complete your contact.";
        window.location.href = mailto;
        return;
      }
      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      try {
        const response = await fetch(siteConfig.formEndpoint, {
          method:"POST", headers:{"Content-Type":"application/json",Accept:"application/json"}, body:JSON.stringify(payload)
        });
        if (!response.ok) throw new Error("The form service returned " + response.status);
        form.reset();
        status.textContent = "Message sent. Thanks for reaching out.";
      } catch {
        status.dataset.state = "error";
        status.textContent = "The message could not be sent. Please email " + siteConfig.email + " directly.";
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
      }
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
  renderProjects();
  configureWhatsApp();
  setupNavigation();
  setupHeaderGlass();
  setupScrollReveal();
  setupPointerSheen();
  setupContactForm();
  loadRepositories();
})();
