/*
  Supabase Configuration & Phase 2 Data Loader
  Uses the publishable/anon key (safe for public read-only access).
*/
window.SUPABASE_CONFIG = {
  url: "https://jdxdynzfzbawelcsqpki.supabase.co",
  anonKey: "sb_publishable__Xml10qgD8sK0XPQ4fmayg_aSRnoqYE"
};

window.getSupabaseClient = function () {
  if (!window.supabase || !window.supabase.createClient) return null;
  if (!window._supabaseClient) {
    window._supabaseClient = window.supabase.createClient(
      window.SUPABASE_CONFIG.url,
      window.SUPABASE_CONFIG.anonKey
    );
  }
  return window._supabaseClient;
};

window.loadOrgChartFromSupabase = async function () {
  const client = window.getSupabaseClient();
  if (!client) return null;

  try {
    const [divRes, offRes, secRes, perRes, themeRes] = await Promise.all([
      client.from("divisions").select("*").eq("is_published", true).order("display_order", { ascending: true }),
      client.from("offices").select("*").eq("is_published", true).order("display_order", { ascending: true }),
      client.from("sections").select("*").eq("is_published", true).order("display_order", { ascending: true }),
      client.from("personnel").select("*").eq("is_published", true).order("display_order", { ascending: true }),
      client.from("themes").select("*").eq("is_active", true).limit(1)
    ]);

    const resolveUpload = (val) => {
      if (!val) return "";
      if (/^(https?:|data:|\/|upload\/)/i.test(val)) return val;
      return `upload/${val}`;
    };

    if (themeRes?.data?.length) {
      const t = themeRes.data[0];
      const root = document.documentElement.style;
      if (t.primary_color) root.setProperty("--navy", t.primary_color);
      if (t.secondary_color) root.setProperty("--orange", t.secondary_color);
      if (t.bg_color) root.setProperty("--bg", t.bg_color);
      if (t.card_bg_color) root.setProperty("--ice", t.card_bg_color);
      if (t.font_family) document.body.style.fontFamily = t.font_family;
      if (t.logo_url) {
        const logoSrc = resolveUpload(t.logo_url);
        const imgs = document.querySelectorAll(".brand-logo, .site-logo, header img");
        if (imgs.length) {
          imgs.forEach(img => { img.src = logoSrc; });
        } else {
          const brandMark = document.querySelector(".brand-mark");
          if (brandMark) {
            brandMark.innerHTML = `<img src="${logoSrc}" alt="SDO Logo" style="width:44px;height:44px;object-fit:contain;border-radius:8px;" />`;
          }
        }
      }
      if (t.bg_image_url) {
        const bgSrc = resolveUpload(t.bg_image_url);
        const vp = document.getElementById("chartViewport") || document.body;
        vp.style.backgroundImage = `url("${bgSrc}")`;
        vp.style.backgroundSize = "cover";
        vp.style.backgroundPosition = "center";
      }
    }

    if (divRes.error || offRes.error || secRes.error || perRes.error) {
      console.warn("Supabase query error, falling back to local org-data.js:", divRes.error || offRes.error || secRes.error || perRes.error);
      return null;
    }

    if (!divRes.data?.length || !perRes.data?.length) {
      console.info("Supabase tables are empty, falling back to local org-data.js.");
      return null;
    }

    const sectionsByOffice = new Map();
    (secRes.data || []).forEach(s => {
      if (!sectionsByOffice.has(s.office_id)) sectionsByOffice.set(s.office_id, []);
      sectionsByOffice.get(s.office_id).push({ id: s.id, name: s.name });
    });

    const officesByDivision = new Map();
    (offRes.data || []).forEach(o => {
      // LEADERSHIP is used for top-level placement, not as a regular office filter
      if (o.id === "LEADERSHIP") return;
      if (!officesByDivision.has(o.division_id)) officesByDivision.set(o.division_id, []);
      officesByDivision.get(o.division_id).push({
        id: o.id,
        name: o.name,
        sections: sectionsByOffice.get(o.id) || []
      });
    });

    const divisions = divRes.data.map(d => ({
      id: d.id,
      name: d.name,
      shortName: d.short_name,
      offices: officesByDivision.get(d.id) || []
    }));

    const personnel = perRes.data.map(p => ({
      id: p.id,
      employeeNo: p.employee_no || "",
      name: p.full_name,
      position: p.position,
      photoUrl: resolveUpload(p.photo_url),
      division: p.division_id,
      office: p.office_id,
      section: p.section_id || "",
      reportsTo: p.reports_to || null,
      order: p.display_order || 0
    }));

    return {
      organization: window.ORG_CHART_DATA?.organization || "Schools Division Office of San Pedro City",
      title: window.ORG_CHART_DATA?.title || "Organizational Chart",
      divisions,
      personnel
    };
  } catch (err) {
    console.warn("Failed to load from Supabase, falling back to local org-data.js:", err);
    return null;
  }
};
