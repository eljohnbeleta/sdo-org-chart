(async () => {
  "use strict";
  const data = (typeof window.loadOrgChartFromSupabase === "function"
    ? await window.loadOrgChartFromSupabase()
    : null) || window.ORG_CHART_DATA;
  const isEmbed = Boolean(window.ORG_CHART_EMBED);
  const $ = (id) => document.getElementById(id);
  const els = {
    division: $("divisionFilter"), office: $("officeFilter"), search: $("searchInput"),
    root: $("chartRoot"), canvas: $("chartCanvas"), viewport: $("chartViewport"),
    title: $("viewTitle"), summary: $("resultSummary"), quick: $("quickFilters"),
    sections: $("sectionFilters"), units: $("unitFilters"),
    dialog: $("personDialog"), details: $("personDetails"), toast: $("toast")
  };
  let zoom = 1;
  let toastTimer;

  const divisionById = new Map(data.divisions.map(d => [d.id, d]));
  const allOffices = data.divisions.flatMap(d => d.offices.map(o => ({...o, divisionId:d.id, divisionName:d.name})));
  const officeById = new Map(allOffices.map(o => [o.id, o]));
  const people = data.personnel;

  function params() { return new URLSearchParams(location.search); }
  function getFilters() {
    const p = params();
    return {
      division: els.division.value || p.get("division") || "",
      office: els.office.value || p.get("office") || "",
      search: els.search.value || p.get("q") || ""
    };
  }
  function setUrl() {
    const p = new URLSearchParams();
    if (els.division.value) p.set("division", els.division.value);
    if (els.office.value) p.set("office", els.office.value);
    if (els.search.value.trim()) p.set("q", els.search.value.trim());
    const query = p.toString();
    history.replaceState({}, "", location.pathname + (query ? "?" + query : ""));
  }
  function escapeHtml(value="") {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function labelForOffice(id) {
    if (id === "LEADERSHIP") return "Office of the Schools Division Superintendent";
    if (id === "SGOD-LEAD") return "School Governance and Operations Division";
    if (id === "CID-LEAD") return "Curriculum Implementation Division";
    return officeById.get(id)?.name || id || "Office";
  }
  function divisionOptions() {
    data.divisions.forEach(d => els.division.add(new Option(d.shortName + " — " + d.name, d.id)));
    const p = params();
    if (p.get("division")) els.division.value = p.get("division");
    renderQuickFilters();
  }
  function officeOptions() {
    const current = els.office.value || params().get("office") || "";
    els.office.innerHTML = '<option value="">All offices</option>';
    const div = els.division.value;
    allOffices.filter(o => !div || o.divisionId === div).forEach(o => {
      const opt = new Option(o.name, o.id);
      els.office.add(opt);
      (o.sections || []).forEach(section => {
        els.office.add(new Option("— " + section.name, section.id));
      });
    });
    // Include top-level division leadership nodes as selectable units.
    if (!div || div === "SGOD") els.office.add(new Option("SGOD Leadership", "SGOD-LEAD"));
    if (!div || div === "CID") els.office.add(new Option("CID Leadership", "CID-LEAD"));
    if (!div || div === "OSDS") els.office.add(new Option("OSDS Leadership", "LEADERSHIP"));
    if ([...els.office.options].some(o => o.value === current)) els.office.value = current;
  }
  function renderQuickFilters() {
    if (!els.quick) return;
    els.quick.innerHTML = "";
    const all = document.createElement("button");
    all.className = "chip" + (!els.division.value ? " active" : "");
    all.textContent = "All divisions";
    all.addEventListener("click", () => { els.division.value = ""; officeOptions(); els.office.value=""; applyFilters(); });
    els.quick.append(all);
    data.divisions.forEach(d => {
      const b = document.createElement("button");
      b.className = "chip" + (els.division.value === d.id ? " active" : "");
      b.textContent = d.shortName;
      b.addEventListener("click", () => { els.division.value = d.id; officeOptions(); els.office.value=""; applyFilters(); });
      els.quick.append(b);
    });

    const div = els.division.value;
    const filteredOffices = allOffices.filter(o => !div || o.divisionId === div);

    if (els.units) {
      els.units.innerHTML = "";
      filteredOffices.forEach(o => {
        const b = document.createElement("button");
        b.className = "chip" + (els.office.value === o.id || (o.sections || []).some(s => s.id === els.office.value) ? " active" : "");
        b.textContent = o.name;
        b.addEventListener("click", () => {
          els.office.value = els.office.value === o.id ? "" : o.id;
          applyFilters();
        });
        els.units.append(b);
      });
    }

    if (els.sections) {
      els.sections.innerHTML = "";
      const selectedOffice = filteredOffices.find(o => o.id === els.office.value || (o.sections || []).some(s => s.id === els.office.value));
      const sectionsToShow = selectedOffice
        ? (selectedOffice.sections || [])
        : filteredOffices.flatMap(o => o.sections || []);
      sectionsToShow.forEach(s => {
        const b = document.createElement("button");
        b.className = "chip" + (els.office.value === s.id ? " active" : "");
        b.textContent = s.name;
        b.addEventListener("click", () => {
          els.office.value = els.office.value === s.id ? (selectedOffice ? selectedOffice.id : "") : s.id;
          applyFilters();
        });
        els.sections.append(b);
      });
    }
  }
  function visiblePeople(filters) {
    const q = filters.search.trim().toLowerCase();
    return people.filter(p => {
      // Keep the top leadership visible as context when a division is selected.
      if (filters.division && p.division !== filters.division && !["sds","asds"].includes(p.id)) return false;
      if (filters.office && p.office !== filters.office && p.section !== filters.office) return false;
      if (q && ![p.name,p.position,labelForOffice(p.office),p.section].join(" ").toLowerCase().includes(q)) return false;
      return true;
    });
  }
  function avatar(person) {
    const initials = person.initials || person.name.split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase();
    const src = person.photoUrl || person.photo;
    if (src) return `<img class="person-photo" src="${escapeHtml(src)}" alt="">`;
    return `<span class="avatar-initials">${escapeHtml(initials)}</span>`;
  }
  function personCard(person) {
    const section = person.section ? officeById.get(person.office)?.sections?.find(s=>s.id===person.section)?.name || "" : "";
    return `<button class="person-card" type="button" data-person="${escapeHtml(person.id)}" aria-label="View ${escapeHtml(person.name)}">
      <span class="person-avatar">${avatar(person)}</span>
      <span class="person-copy"><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.position)}</small>${section ? `<small class="person-section">${escapeHtml(section)}</small>` : ""}</span>
    </button>`;
  }
  function nodeHeader(title, type="office") {
    return `<div class="node-heading ${type}"><span>${escapeHtml(title)}</span></div>`;
  }
  function renderLeadership(filtered) {
    const leaders = filtered.filter(p => p.office === "LEADERSHIP" || p.reportsTo === null);
    const sds = leaders.find(p => p.reportsTo === null || p.id === "sds") || leaders[0];
    const assistants = leaders.filter(p => p !== sds);
    if (!sds && !assistants.length) return "";
    return `<section class="leadership">
      <div class="leader-main">${sds ? personCard(sds) : ""}</div>
      ${assistants.length ? `<div class="leader-support">${assistants.map(personCard).join("")}</div>` : ""}
    </section>`;
  }
  function renderDivision(div, filtered, selectedOffice) {
    const divisionPeople = filtered.filter(p => p.division === div.id && p.office !== "LEADERSHIP");
    const officeIds = [...new Set(divisionPeople.map(p => p.office))];
    const officeGroups = officeIds.map(id => {
      const office = officeById.get(id);
      const members = divisionPeople.filter(p => p.office === id).sort((a,b)=>(a.order||99)-(b.order||99));
      return {id, name: labelForOffice(id), members, sectionGroups: office?.sections || []};
    }).filter(g => g.members.length);
    if (!officeGroups.length) return "";
    return `<section class="division-column" data-division="${div.id}">
      ${nodeHeader(div.shortName, "division")}
      <div class="division-subtitle">${escapeHtml(div.name)}</div>
      <div class="office-grid">${officeGroups.map(group => {
        const hasSections = group.sectionGroups.length > 0 && group.members.some(m => m.section);
        if (!hasSections) {
          return `
        <article class="office-group" data-office="${escapeHtml(group.id)}">
          ${nodeHeader(group.name, "office")}
          <div class="office-members">${group.members.map(personCard).join("")}</div>
        </article>`;
        }
        const directMembers = group.members.filter(m => !m.section);
        const sectionsHtml = group.sectionGroups.map(sec => {
          const secMembers = group.members.filter(m => m.section === sec.id);
          if (!secMembers.length) return "";
          return `<div class="section-group" data-section="${escapeHtml(sec.id)}">
            ${nodeHeader(sec.name, "section")}
            <div class="office-members">${secMembers.map(personCard).join("")}</div>
          </div>`;
        }).join("");
        return `
        <article class="office-group has-sections" data-office="${escapeHtml(group.id)}">
          ${nodeHeader(group.name, "office")}
          ${directMembers.length ? `<div class="office-members">${directMembers.map(personCard).join("")}</div>` : ""}
          <div class="section-grid">${sectionsHtml}</div>
        </article>`;
      }).join("")}</div>
    </section>`;
  }
  function renderChart(filtered, filters) {
    const leadership = renderLeadership(filtered);
    const divs = data.divisions
      .filter(d => !filters.division || d.id === filters.division)
      .map(d => renderDivision(d, filtered, filters.office)).join("");
    const hasResults = leadership || divs;
    els.root.innerHTML = hasResults ? `${leadership}<div class="division-row">${divs}</div>` :
      `<div class="empty-state"><span>⌕</span><h3>No matching personnel found</h3><p>Try another division, office, or search term.</p></div>`;
    els.root.querySelectorAll("[data-person]").forEach(button => button.addEventListener("click", () => openPerson(button.dataset.person)));
    // Focused office view: retain only selected office and its division leader where applicable.
    if (filters.office) {
      els.root.querySelectorAll(".office-group").forEach(el => {
        if (el.dataset.office !== filters.office) el.remove();
      });
      const selected = officeById.get(filters.office);
      const leadershipOnly = ["LEADERSHIP","SGOD-LEAD","CID-LEAD"].includes(filters.office);
      if (leadershipOnly) els.root.querySelectorAll(".division-column").forEach(el => el.remove());
      els.root.querySelectorAll(".division-column").forEach(el => {
        if (!el.querySelector(".office-group")) el.remove();
      });
      if (!els.root.querySelector(".division-column") && !leadershipOnly) {
        // Search can match a section id; the office group remains filtered by section records.
      }
    }
  }
  function updateHeadings(filters, count) {
    const division = divisionById.get(filters.division);
    const office = officeById.get(filters.office);
    els.title.textContent = filters.office ? labelForOffice(filters.office) :
      division ? division.shortName + " Organizational Chart" : "Complete Organizational Chart";
    els.summary.textContent = `${count} ${count === 1 ? "person" : "people"} shown` +
      (filters.search ? ` · Search: “${filters.search}”` : "") +
      (isEmbed ? " · Embedded view" : "");
  }
  function applyFilters() {
    const filters = { division:els.division.value, office:els.office.value, search:els.search.value };
    const filtered = visiblePeople(filters);
    setUrl();
    renderQuickFilters();
    renderChart(filtered, filters);
    updateHeadings(filters, filtered.length);
    if (filters.office && !officeById.has(filters.office) && !["LEADERSHIP","SGOD-LEAD","CID-LEAD"].includes(filters.office)) {
      // A section filter is supported by matching personnel.section.
    }
  }
  function openPerson(id) {
    const p = people.find(x=>x.id===id);
    if (!p) return;
    const div = divisionById.get(p.division);
    const supervisor = people.find(x=>x.id===p.reportsTo);
    els.details.innerHTML = `<div class="profile-top"><div class="profile-avatar">${avatar(p)}</div><div><p class="eyebrow">Personnel profile</p><h2>${escapeHtml(p.name)}</h2><p>${escapeHtml(p.position)}</p></div></div>
      <dl class="profile-meta"><div><dt>Division</dt><dd>${escapeHtml(div?.shortName || p.division)}</dd></div><div><dt>Office / Unit</dt><dd>${escapeHtml(labelForOffice(p.office))}</dd></div>${p.section ? `<div><dt>Section</dt><dd>${escapeHtml(officeById.get(p.office)?.sections?.find(s=>s.id===p.section)?.name || p.section)}</dd></div>` : ""}<div><dt>Reports to</dt><dd>${escapeHtml(supervisor?.name || "Not specified")}</dd></div></dl>`;
    els.dialog.showModal();
  }
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>els.toast.classList.remove("show"), 2600);
  }
  function setZoom(next) {
    zoom = Math.max(.55, Math.min(1.5, next));
    els.canvas.style.setProperty("--chart-scale", zoom);
    $("zoomValue") && ($("zoomValue").textContent = Math.round(zoom*100)+"%");
  }
  function init() {
    divisionOptions();
    officeOptions();
    if (params().get("office")) els.office.value = params().get("office");
    if (params().get("q")) els.search.value = params().get("q");
    applyFilters();
    els.division.addEventListener("change", () => { officeOptions(); applyFilters(); });
    els.office.addEventListener("change", applyFilters);
    els.search.addEventListener("input", applyFilters);
    $("clearButton")?.addEventListener("click", () => { els.division.value=""; officeOptions(); els.office.value=""; els.search.value=""; applyFilters(); });
    $("resetButton")?.addEventListener("click", () => { els.division.value=""; officeOptions(); els.office.value=""; els.search.value=""; applyFilters(); });
    $("shareButton")?.addEventListener("click", async () => {
      const url = location.href;
      try { await navigator.clipboard.writeText(url); showToast("Filtered link copied to clipboard."); }
      catch { showToast("Copy this page URL to share the current filtered view."); }
    });
    $("zoomIn")?.addEventListener("click", () => setZoom(zoom+.1));
    $("zoomOut")?.addEventListener("click", () => setZoom(zoom-.1));
    $("fitButton")?.addEventListener("click", () => {
      const available = els.viewport.clientWidth - 36;
      const content = els.root.scrollWidth || els.root.offsetWidth;
      setZoom(Math.min(1, available/content));
    });
    $("dialogClose")?.addEventListener("click", () => els.dialog.close());
    els.dialog?.addEventListener("click", e => { if (e.target === els.dialog) els.dialog.close(); });
  }
  init();
})();
