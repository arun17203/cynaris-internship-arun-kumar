"use strict";

/* ============================================================================
 * 1. LEGACY ES5 REFERENCE -> REFACTORED ES6+ IMPLEMENTATION
 * ============================================================================
 * Legacy ES5 pattern (before refactoring):
 *
 *   var TAX_RATE = 0.18;
 *   function formatCourseSummary(course) {
 *     var name = course.name || "Untitled";
 *     var price = course.price || 0;
 *     var total = price + price * TAX_RATE;
 *     return name + " - $" + total.toFixed(2);
 *   }
 *   function filterByTrack(items, track) {
 *     var result = [];
 *     for (var i = 0; i < items.length; i++) {
 *       if (items[i].track === track) {
 *         result.push(items[i]);
 *       }
 *     }
 *     return result;
 *   }
 * ============================================================================ */

const DEFAULT_TAX_RATE = 0.18;

/**
 * Formats a summary label using ES6+ object destructuring, default values,
 * arrow functions, and template literals.
 */
const formatModuleSummary = (
  { title = "Untitled Module", hours = 0, track = "General" },
  taxRate = DEFAULT_TAX_RATE
) => {
  const weightedEffort = (hours * (1 + taxRate)).toFixed(1);
  return `${title} [${track}] — ${hours}h base (${weightedEffort}h weighted)`;
};

/**
 * Dataset of internship engineering modules for filter(), map(), and reduce().
 */
const INITIAL_MODULES = [
  {
    id: 1,
    title: "Semantic HTML5 & Accessibility",
    track: "Frontend",
    level: "Beginner",
    hours: 4,
    completed: true,
    tags: ["HTML5", "ARIA", "SEO"],
    mentor: { name: "Priya Sharma", role: "Lead UI Engineer" },
  },
  {
    id: 2,
    title: "CSS Flexbox & Grid Architecture",
    track: "Frontend",
    level: "Intermediate",
    hours: 6,
    completed: true,
    tags: ["Flexbox", "CSS Grid", "Transitions"],
    mentor: { name: "Priya Sharma", role: "Lead UI Engineer" },
  },
  {
    id: 3,
    title: "Modern JavaScript ES6+ Patterns",
    track: "JavaScript",
    level: "Intermediate",
    hours: 8,
    completed: false,
    tags: ["ES6+", "Destructuring", "Array Methods"],
    mentor: { name: "Rohan Verma", role: "Staff JS Architect" },
  },
  {
    id: 4,
    title: "Closures, Scope & Event Loop",
    track: "JavaScript",
    level: "Advanced",
    hours: 5,
    completed: false,
    tags: ["Closures", "Promises", "Microtasks"],
    mentor: { name: "Rohan Verma", role: "Staff JS Architect" },
  },
  {
    id: 5,
    title: "REST API Integration & Async/Await",
    track: "Backend",
    level: "Intermediate",
    hours: 7,
    completed: false,
    tags: ["Fetch API", "JSON", "Error Handling"],
    mentor: { name: "Ananya Iyer", role: "Backend Engineer" },
  },
  {
    id: 6,
    title: "Git Branching & PR Workflows",
    track: "Tooling",
    level: "Beginner",
    hours: 3,
    completed: true,
    tags: ["Git", "GitHub", "Code Review"],
    mentor: { name: "Karthik Nair", role: "DevOps Mentor" },
  },
];

/* ============================================================================
 * 2. ES6+ ARRAY METHODS: filter(), map(), reduce() & DESTRUCTURING
 * ============================================================================ */

/**
 * Filters modules by track, completion status, and search query.
 */
const filterModules = (
  modules,
  { track = "All", status = "all", query = "" } = {}
) => {
  const normalizedQuery = query.trim().toLowerCase();

  return modules.filter(({ title, track: itemTrack, completed, tags, mentor }) => {
    if (track !== "All" && itemTrack !== track) return false;
    if (status === "completed" && !completed) return false;
    if (status === "pending" && completed) return false;
    if (!normalizedQuery) return true;

    const searchableText = [title, itemTrack, mentor?.name ?? "", ...tags]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
};

/**
 * Maps modules into normalized UI view models using object & array destructuring.
 */
const mapModuleCards = (modules) =>
  modules.map((moduleItem) => {
    const {
      id,
      title,
      track,
      level,
      hours,
      completed,
      tags: [primaryTag = "Core", ...secondaryTags],
      mentor: { name: mentorName = "Mentor", role: mentorRole = "Engineer" } = {},
    } = moduleItem;

    return {
      id,
      title,
      track,
      level,
      hours,
      completed,
      primaryTag,
      secondaryTags,
      mentorSummary: `${mentorName} (${mentorRole})`,
      formattedEffort: `${hours} hrs`,
      statusLabel: completed ? "Completed" : "In Progress",
    };
  });

/**
 * Aggregates module metrics using reduce().
 */
const summarizeModules = (modules) =>
  modules.reduce(
    (acc, { hours, completed, track }) => {
      const totalHours = acc.totalHours + hours;
      const completedCount = acc.completedCount + (completed ? 1 : 0);
      const trackHours = {
        ...acc.trackHours,
        [track]: (acc.trackHours[track] || 0) + hours,
      };

      return {
        totalCount: acc.totalCount + 1,
        completedCount,
        pendingCount: acc.totalCount + 1 - completedCount,
        totalHours,
        completionRate: Math.round(
          (completedCount / (acc.totalCount + 1)) * 100
        ),
        trackHours,
      };
    },
    {
      totalCount: 0,
      completedCount: 0,
      pendingCount: 0,
      totalHours: 0,
      completionRate: 0,
      trackHours: {},
    }
  );

/**
 * Demonstrates array destructuring (head, runner-up, and rest elements).
 */
const getTopSpotlight = (modules) => {
  const sorted = [...modules].sort((a, b) => b.hours - a.hours);
  const [topModule, secondModule, ...remainingModules] = sorted;

  return {
    topModule: topModule ?? null,
    secondModule: secondModule ?? null,
    remainingCount: remainingModules.length,
  };
};

/* ============================================================================
 * 3. CLOSURE EXAMPLE (STATEFUL LOGGER FACTORY)
 * ============================================================================ */

/**
 * Returns a closure that retains private `runCount` across invocations.
 */
const createExecutionCounter = (label = "Event Loop Run") => {
  let runCount = 0;

  return () => {
    runCount += 1;
    return `${label} #${runCount}`;
  };
};

/* ============================================================================
 * 4. INTERACTIVE DOM CONTROLLER & EVENT LISTENERS
 * ============================================================================ */

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const initApp = () => {
  const state = {
    modules: [...INITIAL_MODULES],
    track: "All",
    status: "all",
    query: "",
    sortBy: "default",
  };

  const trackFiltersEl = document.getElementById("track-filters");
  const statusSelectEl = document.getElementById("status-filter");
  const sortSelectEl = document.getElementById("sort-order");
  const searchInputEl = document.getElementById("module-search");
  const moduleGridEl = document.getElementById("module-grid");
  const statsGridEl = document.getElementById("stats-grid");
  const spotlightEl = document.getElementById("destructuring-spotlight");
  const addFormEl = document.getElementById("add-module-form");
  const formFeedbackEl = document.getElementById("form-feedback");
  const eventLoopBtn = document.getElementById("run-event-loop-btn");
  const eventLoopLogEl = document.getElementById("event-loop-log");

  if (!moduleGridEl || !statsGridEl) return;

  const nextRunLabel = createExecutionCounter("Closure Run");

  const getSortedModules = (list) => {
    const copy = [...list];
    if (state.sortBy === "hours-desc") {
      return copy.sort((a, b) => b.hours - a.hours);
    }
    if (state.sortBy === "hours-asc") {
      return copy.sort((a, b) => a.hours - b.hours);
    }
    if (state.sortBy === "title") {
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    }
    return copy;
  };

  const renderStats = (allModules, visibleModules) => {
    const {
      totalCount,
      completedCount,
      totalHours,
      completionRate,
      trackHours,
    } = summarizeModules(allModules);

    const visibleSummary = summarizeModules(visibleModules);
    const trackBreakdown = Object.entries(trackHours)
      .map(([name, hrs]) => `${name}: ${hrs}h`)
      .join(" · ");

    statsGridEl.innerHTML = `
      <article class="stat-card">
        <span class="stat-label">Total Modules</span>
        <strong class="stat-value">${visibleSummary.totalCount} / ${totalCount}</strong>
        <span class="stat-note">Showing filtered vs. total</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Completed</span>
        <strong class="stat-value">${completedCount} (${completionRate}%)</strong>
        <span class="stat-note">Computed via reduce()</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Total Effort</span>
        <strong class="stat-value">${totalHours} hrs</strong>
        <span class="stat-note">${escapeHtml(trackBreakdown)}</span>
      </article>
      <article class="stat-card">
        <span class="stat-label">Filtered Effort</span>
        <strong class="stat-value">${visibleSummary.totalHours} hrs</strong>
        <span class="stat-note">${visibleSummary.pendingCount} pending in view</span>
      </article>
    `;
  };

  const renderSpotlight = (modules) => {
    if (!spotlightEl) return;
    const { topModule, secondModule, remainingCount } = getTopSpotlight(modules);

    if (!topModule) {
      spotlightEl.innerHTML = `<p class="empty-note">No modules available for destructuring preview.</p>`;
      return;
    }

    const { title: topTitle, hours: topHours, track: topTrack } = topModule;
    const secondSummary = secondModule
      ? `${secondModule.title} (${secondModule.hours}h)`
      : "None";

    spotlightEl.innerHTML = `
      <div class="spotlight-row">
        <span class="spot-badge">[topModule]</span>
        <span><strong>${escapeHtml(topTitle)}</strong> &middot; ${topHours}h (${escapeHtml(topTrack)})</span>
      </div>
      <div class="spotlight-row">
        <span class="spot-badge">[secondModule]</span>
        <span>${escapeHtml(secondSummary)}</span>
      </div>
      <div class="spotlight-row">
        <span class="spot-badge">[...remaining]</span>
        <span>${remainingCount} additional module${remainingCount === 1 ? "" : "s"} in rest array</span>
      </div>
    `;
  };

  const renderModules = () => {
    const filtered = filterModules(state.modules, {
      track: state.track,
      status: state.status,
      query: state.query,
    });
    const sorted = getSortedModules(filtered);
    const cards = mapModuleCards(sorted);

    renderStats(state.modules, sorted);
    renderSpotlight(sorted);

    if (cards.length === 0) {
      moduleGridEl.innerHTML = `
        <div class="empty-state">
          <h3>No matching modules found</h3>
          <p>Try clearing your search term or selecting the <strong>All</strong> track filter.</p>
        </div>
      `;
      return;
    }

    moduleGridEl.innerHTML = cards
      .map(
        ({
          id,
          title,
          track,
          level,
          hours,
          completed,
          primaryTag,
          secondaryTags,
          mentorSummary,
          formattedEffort,
          statusLabel,
        }) => `
        <article class="module-card ${completed ? "is-completed" : ""}" data-id="${id}">
          <div class="module-top">
            <span class="track-pill">${escapeHtml(track)}</span>
            <span class="status-pill ${completed ? "done" : "pending"}">${statusLabel}</span>
          </div>
          <h3>${escapeHtml(title)}</h3>
          <p class="module-meta">
            <span>${escapeHtml(level)}</span> &middot;
            <span>${escapeHtml(formattedEffort)}</span>
          </p>
          <p class="module-mentor">Mentor: ${escapeHtml(mentorSummary)}</p>
          <ul class="tag-row" aria-label="Module topics">
            <li class="tag-primary">${escapeHtml(primaryTag)}</li>
            ${secondaryTags
              .map((tag) => `<li>${escapeHtml(tag)}</li>`)
              .join("")}
          </ul>
          <div class="module-actions">
            <button
              type="button"
              class="toggle-btn"
              data-action="toggle-complete"
              data-id="${id}"
              aria-pressed="${completed}"
            >
              ${completed ? "Mark In Progress" : "Mark Completed"}
            </button>
            <button
              type="button"
              class="remove-btn"
              data-action="remove-module"
              data-id="${id}"
              aria-label="Remove ${escapeHtml(title)}"
            >
              Remove
            </button>
          </div>
        </article>
      `
      )
      .join("");
  };

  /* Event Listener 1: Track filter buttons (event delegation) */
  trackFiltersEl?.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-track]");
    if (!button) return;

    const { track } = button.dataset;
    state.track = track;

    trackFiltersEl
      .querySelectorAll("button[data-track]")
      .forEach((btn) => {
        const isActive = btn.dataset.track === track;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

    renderModules();
  });

  /* Event Listener 2: Live search input */
  searchInputEl?.addEventListener("input", ({ target }) => {
    state.query = target.value;
    renderModules();
  });

  /* Event Listener 3: Status & sort dropdowns */
  statusSelectEl?.addEventListener("change", ({ target }) => {
    state.status = target.value;
    renderModules();
  });

  sortSelectEl?.addEventListener("change", ({ target }) => {
    state.sortBy = target.value;
    renderModules();
  });

  /* Event Listener 4: Card action buttons via event delegation */
  moduleGridEl.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("button[data-action]");
    if (!actionBtn) return;

    const { action, id } = actionBtn.dataset;
    const numericId = Number(id);

    if (action === "toggle-complete") {
      state.modules = state.modules.map((item) =>
        item.id === numericId ? { ...item, completed: !item.completed } : item
      );
      renderModules();
    }

    if (action === "remove-module") {
      state.modules = state.modules.filter((item) => item.id !== numericId);
      renderModules();
    }
  });

  /* Event Listener 5: Add new module form submission */
  addFormEl?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(addFormEl);
    const title = String(formData.get("title") || "").trim();
    const track = String(formData.get("track") || "JavaScript");
    const level = String(formData.get("level") || "Intermediate");
    const hours = Number(formData.get("hours") || 1);
    const rawTags = String(formData.get("tags") || "ES6+");

    if (!title || Number.isNaN(hours) || hours <= 0) {
      if (formFeedbackEl) {
        formFeedbackEl.textContent = "Please provide a valid module title and positive hours.";
      }
      return;
    }

    const tags = rawTags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const newModule = {
      id: Date.now(),
      title,
      track,
      level,
      hours,
      completed: false,
      tags: tags.length > 0 ? tags : ["ES6+"],
      mentor: { name: "Arun Kumar", role: "Full Stack Intern" },
    };

    state.modules = [newModule, ...state.modules];
    addFormEl.reset();

    if (formFeedbackEl) {
      formFeedbackEl.textContent = `Added: ${formatModuleSummary(newModule)}`;
    }

    renderModules();
  });

  /* Event Listener 6: Closure + Event Loop execution trace demo */
  eventLoopBtn?.addEventListener("click", () => {
    if (!eventLoopLogEl) return;

    const runTitle = nextRunLabel();
    const logs = [`[${runTitle}] 1. Synchronous call stack start`];

    const appendLine = (line) => {
      logs.push(line);
      eventLoopLogEl.textContent = logs.join("\n");
    };

    Promise.resolve().then(() => {
      appendLine(`[${runTitle}] 3. Microtask queue (Promise.then) runs before setTimeout`);
    });

    setTimeout(() => {
      appendLine(`[${runTitle}] 4. Macrotask queue (setTimeout 0ms) runs after microtasks`);
    }, 0);

    appendLine(`[${runTitle}] 2. Synchronous call stack end`);
  });

  renderModules();
};

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initApp);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    INITIAL_MODULES,
    formatModuleSummary,
    filterModules,
    mapModuleCards,
    summarizeModules,
    getTopSpotlight,
    createExecutionCounter,
  };
}
