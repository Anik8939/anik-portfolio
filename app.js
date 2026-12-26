let activeCategory = "all";
    let toastTimer = null;

    function showToast(msg) {
      const el = document.getElementById("toast");
      el.textContent = msg;
      el.classList.add("show");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
    }

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          () => showToast(successMsg),
          () => fallbackCopy(text, successMsg)
        );
      } else {
        fallbackCopy(text, successMsg);
      }
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast(successMsg);
      } catch (e) {
        showToast("Copy manually: " + text);
      }
      document.body.removeChild(ta);
    }

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      const icon = document.getElementById("theme-icon");
      if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
      try { localStorage.setItem("anik_theme", theme); } catch (e) {}
    }

    function initTheme() {
      let saved = "light";
      try {
        const stored = localStorage.getItem("anik_theme");
        if (stored === "dark" || stored === "light") saved = stored;
      } catch (e) {}
      applyTheme(saved);
    }

    function renderProjects() {
      const grid = document.getElementById("work-grid");
      const countEl = document.getElementById("result-count");
      const list = activeCategory === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);

      countEl.textContent = "Showing " + list.length + (list.length === 1 ? " release" : " releases");
      grid.innerHTML = list.map((p) => `
        <article class="work-card" data-id="${p.id}">
          <div class="work-thumb-wrap">
            <img class="work-thumb" src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="work-pill">${p.categoryLabel}</span>
          </div>
          <div class="work-body">
            <div class="work-meta">${p.meta}</div>
            <h3 class="work-title">${p.title}</h3>
            <p class="work-summary">${p.summary}</p>
            <div class="work-footer">
              <button type="button" class="inspect-btn" data-inspect="${p.id}">Inspect Specs →</button>
              <span class="ext-link">${p.year}</span>
            </div>
          </div>
        </article>
      `).join("");
    }

    function setCategory(cat) {
      activeCategory = cat;
      document.querySelectorAll("#work-tabs .tab-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.cat === cat);
      });
      renderProjects();
    }

    function setLens(lens) {
      document.querySelectorAll("#lens-pills .lens-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lens === lens);
      });
      const copyEl = document.getElementById("hero-lens-copy");
      if (copyEl && LENS_COPY[lens]) {
        copyEl.textContent = LENS_COPY[lens];
      }
      document.querySelectorAll("#cap-grid .cap-card").forEach((card) => {
        card.classList.toggle("highlighted", lens !== "all" && card.dataset.cap === lens);
      });
      setCategory(lens);
    }

    function openProjectModal(id) {
      const p = PROJECTS.find((item) => item.id === id);
      if (!p) return;
      document.getElementById("pm-title").textContent = p.title;
      const img = document.getElementById("pm-img");
      img.src = p.image;
      img.alt = p.title;
      document.getElementById("pm-meta").textContent = p.categoryLabel + " · " + p.meta;
      document.getElementById("pm-desc").textContent = p.details;
      document.getElementById("pm-specs").innerHTML = p.specs.map(([k, v]) => `
        <div class="spec-box">
          <strong>${k}</strong>
          <span>${v}</span>
        </div>
      `).join("");
      document.getElementById("project-modal").classList.add("open");
    }

    function closeModals() {
      document.getElementById("project-modal").classList.remove("open");
      document.getElementById("privacy-modal").classList.remove("open");
    }

    document.addEventListener("DOMContentLoaded", () => {
      initTheme();
      renderProjects();

      document.getElementById("theme-toggle").addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(cur === "dark" ? "light" : "dark");
      });

      const menuBtn = document.getElementById("mobile-menu-btn");
      const drawer = document.getElementById("mobile-drawer");
      menuBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll(".drawer-link").forEach((a) => {
        a.addEventListener("click", () => {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });

      document.getElementById("lens-pills").addEventListener("click", (e) => {
        const btn = e.target.closest(".lens-btn");
        if (btn) setLens(btn.dataset.lens);
      });

      document.getElementById("work-tabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".tab-btn");
        if (btn) setCategory(btn.dataset.cat);
      });

      document.getElementById("work-grid").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-inspect]");
        if (btn) openProjectModal(btn.dataset.inspect);
      });

      document.getElementById("hero-copy-email").addEventListener("click", () => {
        copyText("anik@workflowora.com", "Copied anik@workflowora.com");
      });
      document.getElementById("support-copy-email").addEventListener("click", () => {
        copyText("anik@workflowora.com", "Copied anik@workflowora.com");
      });

      document.getElementById("dossier-privacy-btn").addEventListener("click", () => {
        document.getElementById("privacy-modal").classList.add("open");
      });
      document.getElementById("footer-privacy-btn").addEventListener("click", () => {
        document.getElementById("privacy-modal").classList.add("open");
      });

      document.getElementById("pm-close").addEventListener("click", closeModals);
      document.getElementById("priv-close").addEventListener("click", closeModals);
      document.getElementById("pm-inquire").addEventListener("click", closeModals);

      document.querySelectorAll(".modal-backdrop").forEach((bd) => {
        bd.addEventListener("click", (e) => {
          if (e.target === bd) closeModals();
        });
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModals();
      });

      function buildInquiryPayload() {
        const topic = document.getElementById("inq-topic").value;
        const name = document.getElementById("inq-name").value.trim() || "Prospective Collaborator";
        const msg = document.getElementById("inq-message").value.trim() || "Hello Shohan, I would like to connect regarding your work.";
        const subject = "[" + topic + "] Inquiry from " + name;
        const body = "Name / Organization: " + name + "\nTopic: " + topic + "\n\nMessage:\n" + msg + "\n\n— Sent via anik.workflowora.com";
        return { subject, body };
      }

      document.getElementById("inquiry-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const { subject, body } = buildInquiryPayload();
        const mailto = "mailto:anik@workflowora.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        window.location.href = mailto;
        showToast("Opening email client for anik@workflowora.com");
      });

      document.getElementById("copy-inquiry-btn").addEventListener("click", () => {
        const { subject, body } = buildInquiryPayload();
        copyText("To: anik@workflowora.com\nSubject: " + subject + "\n\n" + body, "Formatted inquiry copied to clipboard");
      });
    });
