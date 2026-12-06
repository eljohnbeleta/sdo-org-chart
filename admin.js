(() => {
  "use strict";
  const client = window.getSupabaseClient();
  const $ = (id) => document.getElementById(id);

  let divisions = [];
  let offices = [];
  let sections = [];
  let personnel = [];

  const esc = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (name) => String(name || "").trim().split(/\s+/).slice(0, 2).map((w) => w[0] || "").join("").toUpperCase() || "?";

  async function checkSession() {
    const { data } = await client.auth.getSession();
    if (data?.session) {
      $("loginView").classList.add("hidden");
      $("dashboardView").classList.remove("hidden");
      $("signOutBtn").classList.remove("hidden");
      await loadAllData();
    } else {
      $("loginView").classList.remove("hidden");
      $("dashboardView").classList.add("hidden");
      $("signOutBtn").classList.add("hidden");
    }
  }

  async function loadAllData() {
    const [d, o, s, p, t] = await Promise.all([
      client.from("divisions").select("*").order("display_order"),
      client.from("offices").select("*").order("display_order"),
      client.from("sections").select("*").order("display_order"),
      client.from("personnel").select("*").order("display_order"),
      client.from("themes").select("*").eq("is_active", true).limit(1)
    ]);
    if (d.error || o.error || s.error || p.error) {
      console.error("Supabase load error:", d.error || o.error || s.error || p.error);
      alert("Error loading data: " + (d.error || o.error || s.error || p.error).message);
    }
    divisions = d.data || [];
    offices = o.data || [];
    sections = s.data || [];
    personnel = p.data || [];

    if (t?.data?.length) {
      const th = t.data[0];
      if ($("themePreset") && th.preset_name) $("themePreset").value = th.preset_name;
      if ($("themePrimary") && th.primary_color) $("themePrimary").value = th.primary_color;
      if ($("themeSecondary") && th.secondary_color) $("themeSecondary").value = th.secondary_color;
      if ($("themeCardBg") && th.card_bg_color) $("themeCardBg").value = th.card_bg_color;
      if ($("themeLogoUrl")) $("themeLogoUrl").value = th.logo_url || "";
      if ($("themeBgUrl")) $("themeBgUrl").value = th.bg_image_url || "";
    }

    $("statPersonnel").textContent = personnel.length;
    $("statDivisions").textContent = divisions.length;
    $("statOffices").textContent = offices.length;

    populateFilterDropdowns();
    renderTable();
    renderStructureTables();
  }

  function populateFilterDropdowns() {
    const divSel = $("adminDivFilter");
    const curDiv = divSel.value;
    divSel.innerHTML = '<option value="">All Divisions</option>';
    divisions.forEach((d) => divSel.add(new Option(`${d.short_name} — ${d.name}`, d.id)));
    divSel.value = curDiv;

    const offSel = $("adminOfficeFilter");
    const curOff = offSel.value;
    offSel.innerHTML = '<option value="">All Offices</option>';
    offices.filter((o) => !divSel.value || o.division_id === divSel.value)
      .forEach((o) => offSel.add(new Option(o.name, o.id)));
    offSel.value = curOff;
  }

  function renderTable() {
    const q = $("adminSearch").value.trim().toLowerCase();
    const div = $("adminDivFilter").value;
    const off = $("adminOfficeFilter").value;

    const filtered = personnel.filter((p) => {
      if (div && p.division_id !== div) return false;
      if (off && p.office_id !== off) return false;
      if (q) {
        const hay = `${p.full_name} ${p.position} ${p.employee_no || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const offMap = new Map(offices.map((o) => [o.id, o.name]));
    const secMap = new Map(sections.map((s) => [s.id, s.name]));
    const perMap = new Map(personnel.map((p) => [p.id, p.full_name]));

    $("personnelTableBody").innerHTML = filtered.map((p) => {
      const avatar = p.photo_url
        ? `<img class="avatar-sm" src="${esc(p.photo_url)}" alt="${esc(p.full_name)}" />`
        : `<span class="avatar-sm">${esc(initials(p.full_name))}</span>`;
      const unit = [p.division_id, offMap.get(p.office_id) || p.office_id, p.section_id ? secMap.get(p.section_id) : ""].filter(Boolean).join(" / ");
      const sup = p.reports_to ? (perMap.get(p.reports_to) || "—") : "Top-level";
      const badge = p.is_published ? '<span class="badge badge-pub">Published</span>' : '<span class="badge badge-draft">Draft</span>';
      return `
        <tr>
          <td>${avatar}</td>
          <td><strong>${esc(p.full_name)}</strong>${p.employee_no ? `<br><small style="color:#64748b">#${esc(p.employee_no)}</small>` : ""}</td>
          <td>${esc(p.position)}</td>
          <td>${esc(unit)}</td>
          <td>${esc(sup)}</td>
          <td>${badge}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-sm btn-outline" onclick="window._editPerson('${p.id}')">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="window._deletePerson('${p.id}')">Delete</button>
          </td>
        </tr>`;
    }).join("") || '<tr><td colspan="7" style="text-align:center;color:#64748b;padding:24px;">No personnel found.</td></tr>';
  }

  function populateModalSelects(divId, offId, secId, excludeId) {
    const pDiv = $("pDivision");
    pDiv.innerHTML = "";
    divisions.forEach((d) => pDiv.add(new Option(`${d.short_name} — ${d.name}`, d.id)));
    if (divId) pDiv.value = divId;

    const pOff = $("pOffice");
    pOff.innerHTML = "";
    offices.filter((o) => o.division_id === pDiv.value).forEach((o) => pOff.add(new Option(o.name, o.id)));
    if (offId) pOff.value = offId;

    const pSec = $("pSection");
    pSec.innerHTML = '<option value="">None</option>';
    sections.filter((s) => s.office_id === pOff.value).forEach((s) => pSec.add(new Option(s.name, s.id)));
    if (secId) pSec.value = secId;

    const pRep = $("pReportsTo");
    pRep.innerHTML = '<option value="">None (Top-level)</option>';
    personnel.filter((p) => p.id !== excludeId).forEach((p) => pRep.add(new Option(`${p.full_name} (${p.position})`, p.id)));
  }

  function openModal(person = null) {
    $("formError").classList.add("hidden");
    $("pPhotoFile").value = "";
    if (person) {
      $("modalTitle").textContent = "Edit Personnel";
      $("pId").value = person.id;
      $("pFullName").value = person.full_name;
      $("pEmployeeNo").value = person.employee_no || "";
      $("pPosition").value = person.position;
      $("pOrder").value = person.display_order || 1;
      $("pPublished").value = String(person.is_published);
      $("pPhotoUrl").value = person.photo_url || "";
      populateModalSelects(person.division_id, person.office_id, person.section_id, person.id);
      $("pReportsTo").value = person.reports_to || "";
    } else {
      $("modalTitle").textContent = "Add Personnel";
      $("pId").value = "";
      $("pFullName").value = "";
      $("pEmployeeNo").value = "";
      $("pPosition").value = "";
      $("pOrder").value = 1;
      $("pPublished").value = "true";
      $("pPhotoUrl").value = "";
      populateModalSelects(divisions[0]?.id, null, null, null);
      $("pReportsTo").value = "";
    }
    $("personModal").showModal();
  }

  window._editPerson = (id) => {
    const person = personnel.find((p) => p.id === id);
    if (person) openModal(person);
  };

  window._deletePerson = async (id) => {
    const person = personnel.find((p) => p.id === id);
    if (!person || !confirm(`Delete ${person.full_name}?`)) return;
    const { error } = await client.from("personnel").delete().eq("id", id);
    if (error) return alert("Delete failed: " + error.message);
    await loadAllData();
  };

  $("pDivision").addEventListener("change", () => {
    populateModalSelects($("pDivision").value, null, null, $("pId").value);
  });
  $("pOffice").addEventListener("change", () => {
    populateModalSelects($("pDivision").value, $("pOffice").value, null, $("pId").value);
  });

  $("personForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("formError").classList.add("hidden");
    const saveBtn = $("savePersonBtn");
    saveBtn.disabled = true;
    saveBtn.textContent = "Saving...";

    try {
      const photoUrl = $("pPhotoUrl").value.trim() || null;

      const payload = {
        full_name: $("pFullName").value.trim(),
        employee_no: $("pEmployeeNo").value.trim() || null,
        position: $("pPosition").value.trim(),
        division_id: $("pDivision").value,
        office_id: $("pOffice").value,
        section_id: $("pSection").value || null,
        reports_to: $("pReportsTo").value || null,
        display_order: parseInt($("pOrder").value, 10) || 1,
        is_published: $("pPublished").value === "true",
        photo_url: photoUrl,
        updated_at: new Date().toISOString()
      };

      const id = $("pId").value;
      const res = id
        ? await client.from("personnel").update(payload).eq("id", id)
        : await client.from("personnel").insert(payload);

      if (res.error) throw res.error;
      $("personModal").close();
      await loadAllData();
    } catch (err) {
      $("formError").textContent = err.message || "Failed to save personnel.";
      $("formError").classList.remove("hidden");
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = "Save Personnel";
    }
  });

  $("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("loginError").classList.add("hidden");
    const { error } = await client.auth.signInWithPassword({
      email: $("loginEmail").value.trim(),
      password: $("loginPassword").value
    });
    if (error) {
      $("loginError").textContent = error.message;
      $("loginError").classList.remove("hidden");
    } else {
      await checkSession();
    }
  });

  $("signOutBtn").addEventListener("click", async () => {
    await client.auth.signOut();
    await checkSession();
  });

  $("addPersonBtn").addEventListener("click", () => openModal(null));
  $("closeModalBtn").addEventListener("click", () => $("personModal").close());
  $("cancelModalBtn").addEventListener("click", () => $("personModal").close());
  $("adminSearch").addEventListener("input", renderTable);
  $("adminDivFilter").addEventListener("change", () => { populateFilterDropdowns(); renderTable(); });
  $("adminOfficeFilter").addEventListener("change", renderTable);

  const THEME_PRESETS = {
    default: { primary: "#123D70", secondary: "#E87519", bg: "#FFFFFF", card: "#DCE6EF" },
    blue: { primary: "#0F3D6E", secondary: "#2563EB", bg: "#FFFFFF", card: "#EFF6FF" },
    green: { primary: "#14532D", secondary: "#16A34A", bg: "#FFFFFF", card: "#ECFDF5" },
    dark: { primary: "#0F172A", secondary: "#F97316", bg: "#1E293B", card: "#334155" }
  };

  function updateEmbedCode() {
    const base = location.href.replace(/admin\.html.*$/, "embed.html");
    const q = $("embedFilter")?.value || "";
    if ($("embedCode")) {
      $("embedCode").value = `<iframe src="${base}${q}" width="100%" height="850" style="border:0" loading="lazy"></iframe>`;
    }
  }

  $("themePreset")?.addEventListener("change", () => {
    const p = THEME_PRESETS[$("themePreset").value];
    if (!p) return;
    $("themePrimary").value = p.primary;
    $("themeSecondary").value = p.secondary;
    $("themeCardBg").value = p.card;
  });

  $("saveThemeBtn")?.addEventListener("click", async () => {
    const btn = $("saveThemeBtn");
    btn.disabled = true;
    btn.textContent = "Saving...";
    try {
      const presetKey = $("themePreset").value;
      const preset = THEME_PRESETS[presetKey] || THEME_PRESETS.default;

      const logoUrl = $("themeLogoUrl").value.trim() || null;
      const bgImageUrl = $("themeBgUrl").value.trim() || null;

      const { error } = await client.from("themes").upsert({
        id: "default",
        preset_name: presetKey,
        primary_color: $("themePrimary").value,
        secondary_color: $("themeSecondary").value,
        bg_color: preset.bg,
        card_bg_color: $("themeCardBg").value,
        logo_url: logoUrl,
        bg_image_url: bgImageUrl,
        is_active: true,
        updated_at: new Date().toISOString()
      });
      if (error) throw error;
      alert("Theme & assets saved! Refresh the public chart to see the updates.");
    } catch (err) {
      alert("Failed to save theme: " + (err.message || err));
    } finally {
      btn.disabled = false;
      btn.textContent = "Save Theme";
    }
  });

  $("embedFilter")?.addEventListener("change", updateEmbedCode);
  $("copyEmbedBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("embedCode").value);
      alert("Embed code copied to clipboard!");
    } catch {
      $("embedCode").select();
    }
  });

  $("pPhotoFile")?.addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (f) $("pPhotoUrl").value = f.name;
  });

  let activeStructTab = "divisions";

  function renderStructureTables() {
    const pubBadge = (v) => v ? '<span class="badge badge-pub">Published</span>' : '<span class="badge badge-draft">Hidden</span>';
    const divMap = new Map(divisions.map((d) => [d.id, d.short_name]));
    const offMap = new Map(offices.map((o) => [o.id, o.name]));

    if ($("divisionsTableBody")) {
      $("divisionsTableBody").innerHTML = divisions.map((d) => `
        <tr>
          <td><code>${esc(d.id)}</code></td>
          <td><strong>${esc(d.short_name)}</strong></td>
          <td>${esc(d.name)}</td>
          <td>${d.display_order}</td>
          <td>${pubBadge(d.is_published)}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-sm btn-outline" onclick="window._editStruct('divisions','${esc(d.id)}')">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="window._deleteStruct('divisions','${esc(d.id)}')">Delete</button>
          </td>
        </tr>`).join("") || '<tr><td colspan="6" style="text-align:center;color:#64748b;">No divisions.</td></tr>';
    }

    if ($("officesTableBody")) {
      $("officesTableBody").innerHTML = offices.map((o) => `
        <tr>
          <td><code>${esc(o.id)}</code></td>
          <td>${esc(divMap.get(o.division_id) || o.division_id)}</td>
          <td><strong>${esc(o.name)}</strong></td>
          <td>${o.display_order}</td>
          <td>${pubBadge(o.is_published)}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-sm btn-outline" onclick="window._editStruct('offices','${esc(o.id)}')">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="window._deleteStruct('offices','${esc(o.id)}')">Delete</button>
          </td>
        </tr>`).join("") || '<tr><td colspan="6" style="text-align:center;color:#64748b;">No offices.</td></tr>';
    }

    if ($("sectionsTableBody")) {
      $("sectionsTableBody").innerHTML = sections.map((s) => `
        <tr>
          <td><code>${esc(s.id)}</code></td>
          <td>${esc(offMap.get(s.office_id) || s.office_id)}</td>
          <td><strong>${esc(s.name)}</strong></td>
          <td>${s.display_order}</td>
          <td>${pubBadge(s.is_published)}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-sm btn-outline" onclick="window._editStruct('sections','${esc(s.id)}')">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="window._deleteStruct('sections','${esc(s.id)}')">Delete</button>
          </td>
        </tr>`).join("") || '<tr><td colspan="6" style="text-align:center;color:#64748b;">No sub-offices/sections.</td></tr>';
    }
  }

  function setStructTab(tab) {
    activeStructTab = tab;
    ["divisions", "offices", "sections"].forEach((t) => {
      $("tab-" + t)?.classList.toggle("hidden", t !== tab);
    });
    document.querySelectorAll(".struct-tab").forEach((btn) => {
      const isAct = btn.dataset.tab === tab;
      btn.classList.toggle("btn-navy", isAct);
      btn.classList.toggle("btn-outline", !isAct);
    });
    const labels = { divisions: "+ Add Division", offices: "+ Add Office / Unit", sections: "+ Add Sub-Office / Section" };
    if ($("addStructBtn")) $("addStructBtn").textContent = labels[tab] || "+ Add";
  }

  function openStructModal(type, item = null) {
    $("structError").classList.add("hidden");
    $("sType").value = type;
    $("sIsEdit").value = item ? "true" : "";
    $("sId").readOnly = Boolean(item);
    $("sId").value = item?.id || "";
    $("sName").value = item?.name || "";
    $("sOrder").value = item?.display_order ?? 1;
    $("sPublished").value = item ? String(item.is_published) : "true";

    const titles = { divisions: "Division", offices: "Office / Unit", sections: "Sub-Office / Section" };
    $("structModalTitle").textContent = `${item ? "Edit" : "Add"} ${titles[type]}`;

    $("sShortNameGroup").classList.toggle("hidden", type !== "divisions");
    $("sShortName").required = type === "divisions";
    $("sShortName").value = item?.short_name || "";

    $("sParentGroup").classList.toggle("hidden", type === "divisions");
    const parentSel = $("sParentId");
    parentSel.innerHTML = "";
    if (type === "offices") {
      $("sParentLabel").textContent = "Functional Division *";
      divisions.forEach((d) => parentSel.add(new Option(`${d.short_name} — ${d.name}`, d.id)));
      if (item?.division_id) parentSel.value = item.division_id;
    } else if (type === "sections") {
      $("sParentLabel").textContent = "Parent Office / Unit *";
      offices.forEach((o) => parentSel.add(new Option(`${o.name} (${o.division_id})`, o.id)));
      if (item?.office_id) parentSel.value = item.office_id;
    }
    $("structModal").showModal();
  }

  window._editStruct = (type, id) => {
    const list = type === "divisions" ? divisions : type === "offices" ? offices : sections;
    const item = list.find((x) => x.id === id);
    if (item) openStructModal(type, item);
  };

  window._deleteStruct = async (type, id) => {
    if (!confirm(`Delete ${id}? Any linked items or personnel may be affected.`)) return;
    const { error } = await client.from(type).delete().eq("id", id);
    if (error) return alert("Delete failed: " + error.message);
    await loadAllData();
  };

  document.querySelectorAll(".struct-tab").forEach((btn) => {
    btn.addEventListener("click", () => setStructTab(btn.dataset.tab));
  });
  $("addStructBtn")?.addEventListener("click", () => openStructModal(activeStructTab, null));
  $("closeStructModalBtn")?.addEventListener("click", () => $("structModal").close());
  $("cancelStructModalBtn")?.addEventListener("click", () => $("structModal").close());

  $("structForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    $("structError").classList.add("hidden");
    const type = $("sType").value;
    const isEdit = $("sIsEdit").value === "true";
    const id = $("sId").value.trim().toUpperCase();
    const payload = {
      id,
      name: $("sName").value.trim(),
      display_order: parseInt($("sOrder").value, 10) || 1,
      is_published: $("sPublished").value === "true"
    };
    if (type === "divisions") payload.short_name = $("sShortName").value.trim();
    if (type === "offices") payload.division_id = $("sParentId").value;
    if (type === "sections") payload.office_id = $("sParentId").value;

    const res = isEdit
      ? await client.from(type).update(payload).eq("id", id)
      : await client.from(type).insert(payload);

    if (res.error) {
      $("structError").textContent = res.error.message;
      $("structError").classList.remove("hidden");
      return;
    }
    $("structModal").close();
    await loadAllData();
  });

  setStructTab("divisions");
  updateEmbedCode();
  checkSession();
})();
